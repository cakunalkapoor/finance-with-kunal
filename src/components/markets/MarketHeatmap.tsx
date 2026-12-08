"use client";

import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, LineChart, X } from "lucide-react";
import { EQUITY_INDICES, HEATMAP_INDICES } from "@/lib/site-data";
import { yahooQuoteUrl } from "@/lib/external-links";
import { getCompanyName } from "@/lib/ticker-names";
import { formatChange } from "@/lib/utils";
import { changeTone, marketDate } from "./terminal-data";
import { MarketIndexPreview, MarketQuotePopover, useMarketQuotePopover } from "./MarketQuotePreview";
import type { IndexQuote } from "@/types";
import type { HeatmapReturnTarget } from "./heatmap-return-chart";

const indexSymbols: Record<string, string> = {
  sp500: "^GSPC", ndx: "^NDX", tsx: "^GSPTSE", ftse: "^FTSE", dax: "^GDAXI",
  cac: "^FCHI", nifty50: "^NSEI", nikkei: "^N225", hsi: "^HSI", kospi: "^KS11", twse: "^TWII",
};

const Chart = dynamic(() => import("./MarketHeatmapChart"), {
  ssr: false,
  loading: () => <HeatmapLoading />,
});

const HistoryPreview = dynamic(() => import("./HeatmapReturnPreview"), { ssr: false });

type HistorySelection = HeatmapReturnTarget & { title: string; indexName: string };

function HeatmapLoading() {
  return <div className="market-heatmap-loading" role="status">Loading constituent treemap…</div>;
}

class HeatmapBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p className="market-heatmap-loading" role="status">Treemap unavailable. Open the constituent table to browse the saved quotes.</p>
      : this.props.children;
  }
}

export default function MarketHeatmap() {
  const preview = useMarketQuotePopover<IndexQuote>();
  const history = useMarketQuotePopover<HistorySelection>();
  const [activeId, setActiveId] = useState(HEATMAP_INDICES[0]?.id);
  const [activeSector, setActiveSector] = useState("");
  const [nearby, setNearby] = useState(false);
  const [constituentsOpen, setConstituentsOpen] = useState(false);
  const plot = useRef<HTMLDivElement>(null);
  const active = HEATMAP_INDICES.find(({ id }) => id === activeId);
  const indexQuote = EQUITY_INDICES.find(({ symbol }) => active && symbol === indexSymbols[active.id]);
  const sectors = active?.sectors ?? [];
  const stocks = sectors.flatMap(({ children }) => children ?? []);
  const available = stocks.filter(({ change }) => change != null).length;

  useEffect(() => {
    const element = plot.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setNearby(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNearby(true);
      observer.disconnect();
    }, { rootMargin: "180px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  if (!active) return <div className="market-panel"><p className="market-empty">No sector heatmaps are available.</p></div>;

  return (
    <div className="market-panel">
      <div className="market-panel-head">
        <div>
          <h2>Sector heatmaps</h2>
          <p>{active.description}{active.quoteAsOf && ` · Yahoo Finance weekly returns through ${marketDate(active.quoteAsOf)}`}</p>
        </div>
        <div className="market-heatmap-actions">
          <label className="market-select">
            <span className="sr-only">Heatmap index</span>
            <select value={active.id} onChange={(event) => { preview.close(); history.close(); setActiveId(event.target.value); setActiveSector(""); }}>
              {[...HEATMAP_INDICES].sort((a, b) => a.name.localeCompare(b.name, "en")).map(({ id, flag, name }) =>
                <option key={id} value={id}>{flag} {name}</option>,
              )}
            </select>
          </label>
          {indexQuote && <button type="button" className="market-heatmap-index-chart" aria-haspopup="dialog" aria-controls={preview.id}
            aria-label={`${indexQuote.name} chart and stats`} aria-expanded={!!preview.active}
            onPointerEnter={(event) => { if (event.pointerType === "mouse") preview.show(indexQuote, event.currentTarget); }}
            onPointerLeave={preview.leave}
            onClick={(event) => preview.show(indexQuote, event.currentTarget, true)}>
            <LineChart size={15} aria-hidden="true" /> Index chart
          </button>}
        </div>
      </div>
      <div className="market-heatmap-meta">
        <div className="market-heatmap-key" aria-label="Heatmap scale">
          <span className="market-down">Negative</span><span className="market-neutral">Flat</span><span className="market-up">Positive</span><span>Unavailable</span>
        </div>
        <span aria-live="polite">{available}/{stocks.length} quotes · {sectors.length} sectors</span>
      </div>
      <div className="market-heatmap-plot" ref={plot}>
        {nearby ? <HeatmapBoundary key={active.id}><Chart index={active} /></HeatmapBoundary> : <HeatmapLoading />}
      </div>
      <ul className="market-sector-preview market-sector-legend" aria-label={`${active.name} sector returns`}>
        {[...sectors].sort((a, b) => a.name.localeCompare(b.name, "en")).map(({ name, change }) =>
          <li key={name} className={`market-${changeTone(change)}`}>
            <button type="button" aria-haspopup="dialog" aria-controls={history.id}
              aria-expanded={history.active?.quote.group === "sectors" && history.active.quote.key === name}
              aria-label={`${name}, ${change == null ? "weekly return unavailable" : `${formatChange(change)} weekly return`}. View history`}
              onClick={(event) => history.show({
                indexId: active.id, group: "sectors", key: name, title: name, indexName: active.name,
              }, event.currentTarget, true)}>
              <span>{name}</span><strong>{change == null ? "Unavailable" : formatChange(change)}</strong>
            </button>
          </li>,
        )}
      </ul>
      <details className="market-constituents" onToggle={(event) => setConstituentsOpen(event.currentTarget.open)}>
        <summary>Browse constituent data</summary>
        {constituentsOpen && <div>
          <label className="market-select market-constituent-filter">
            <span>Sector</span>
            <select value={activeSector} onChange={(event) => setActiveSector(event.target.value)}>
              <option value="">All sectors</option>
              {sectors.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
          </label>
          <div className="market-scroll-table" tabIndex={0} role="region" aria-label={`${active.name} constituents`}>
            <table>
              <thead><tr><th scope="col">Ticker</th><th scope="col">Sector</th><th scope="col">Weight</th><th scope="col">1W return</th><th scope="col">Quote date</th><th scope="col">History</th></tr></thead>
              <tbody>
                {sectors.filter(({ name }) => !activeSector || activeSector === name).flatMap(({ name, children }) => (children ?? []).map((stock) => {
                  const symbol = stock.yahoo;
                  const href = yahooQuoteUrl(active.id, stock.ticker, symbol);
                  return <tr key={`${name}-${stock.yahoo ?? stock.ticker}`}>
                    <th scope="row">{href ? <a href={href} target="_blank" rel="noopener noreferrer" title={getCompanyName(stock.yahoo ?? stock.ticker, stock.ticker) ?? undefined}>{stock.ticker} <ArrowUpRight size={12} aria-hidden="true" /></a> : stock.ticker}</th>
                    <td>{name}</td><td>{stock.value.toFixed(2)}%</td>
                    <td className={`market-${changeTone(stock.change)}`}>{stock.change == null ? "Unavailable" : formatChange(stock.change)}</td>
                    <td>{stock.asOf ? <time dateTime={stock.asOf}>{marketDate(stock.asOf)}</time> : "—"}</td>
                    <td>{symbol && <button type="button" className="market-constituent-history" aria-haspopup="dialog"
                      aria-controls={history.id} aria-expanded={history.active?.quote.group === "stocks" && history.active.quote.key === stock.yahoo}
                      aria-label={`${stock.ticker} weekly return history`}
                      onClick={(event) => history.show({
                        indexId: active.id, group: "stocks", key: symbol, title: stock.ticker, indexName: active.name,
                      }, event.currentTarget, true)}><LineChart size={15} aria-hidden="true" /></button>}</td>
                  </tr>;
                }))}
              </tbody>
            </table>
          </div>
        </div>}
      </details>
      <MarketQuotePopover preview={history} renderQuote={(target, headingId, close) =>
        <div className="market-quote-content">
          <div className="market-board-focus-title">
            <div><h3 id={headingId}>{target.title}</h3><p>{target.indexName}</p></div>
            <button type="button" className="market-quote-close" aria-label="Close return history" onClick={close}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <HistoryPreview target={target} />
          <p className="market-focus-source">Yahoo Finance · published heatmap snapshots</p>
        </div>} />
      <MarketQuotePopover preview={preview} renderQuote={(quote, headingId, close) =>
        <MarketIndexPreview quote={quote} headingId={headingId} close={close} />} />
    </div>
  );
}
