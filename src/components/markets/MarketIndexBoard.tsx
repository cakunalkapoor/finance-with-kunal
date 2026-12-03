"use client";

import { useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BarChart3 } from "lucide-react";
import { formatChange } from "@/lib/utils";
import type { IndexQuote } from "@/types";
import { MarketIndexPreview, INDEX_RETURN_PERIODS as periods } from "./MarketQuotePreview";
import { changeTone } from "./terminal-data";

const sides = [
  { label: "Leaders", icon: ArrowUpRight, tone: "up" },
  { label: "Laggards", icon: ArrowDownRight, tone: "down" },
] as const;

export default function MarketIndexBoard({ indices }: { indices: IndexQuote[] }) {
  const [period, setPeriod] = useState<(typeof periods)[number]>(periods[1]);
  const [previewSymbol, setPreviewSymbol] = useState<string>();
  const focusPanel = useRef<HTMLElement>(null);
  const ranked = indices.flatMap((quote) => {
    const change = quote[period.key];
    return Number.isFinite(change) ? [{ quote, change }] : [];
  }).sort((a, b) => b.change - a.change || a.quote.name.localeCompare(b.quote.name, "en"));

  const selected = ranked.find(({ quote }) => quote.symbol === previewSymbol) ?? ranked[0];
  const up = ranked.filter(({ change }) => change > 0).length;
  const down = ranked.filter(({ change }) => change < 0).length;
  const counts = [
    { label: "Up", count: up, tone: "up" },
    { label: "Flat", count: ranked.length - up - down, tone: "neutral" },
    { label: "Down", count: down, tone: "down" },
  ];
  const boundary = Math.ceil(ranked.length / 2);
  const groups = [ranked.slice(0, boundary), ranked.slice(boundary).reverse()];

  const quote = selected?.quote;
  return (
    <section className="market-panel market-index-board" aria-labelledby="index-board-heading">
      <div className="market-panel-head market-board-heading">
        <div>
          <h2 id="index-board-heading">Global index board</h2>
          <p>{ranked.length} of {indices.length} indices · Select an index to view its chart</p>
        </div>
        <div className="market-periods" role="group" aria-label="Index ranking period">
          {periods.map((option) => (
            <button key={option.label} type="button" aria-pressed={period === option} onClick={() => setPeriod(option)}>
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {quote ? <div className="market-board-workspace">
        <div className="market-board-list">
          <div className="market-breadth">
            <div className="market-breadth-label">
              <BarChart3 size={15} aria-hidden="true" />
              <h3>Index breadth <span>· {period.label}</span></h3>
              <a href="#indices" className="market-panel-link">All index data <ArrowUpRight size={13} aria-hidden="true" /></a>
            </div>
            <div className="market-breadth-bar" aria-hidden="true">
              {counts.filter(({ count }) => count > 0).map(({ label, count, tone }) =>
                <span key={label} className={`market-${tone}`} style={{ flexGrow: count }} />,
              )}
            </div>
            <div className="market-breadth-counts" aria-live="polite" aria-atomic="true">
              {counts.map(({ label, count, tone }) => <span key={label} className={`market-${tone}`}><strong>{count}</strong> {label}</span>)}
            </div>
          </div>
          <div className="market-rankings">
            {sides.map(({ label, icon: Icon, tone }, side) => (
              <div key={label} className="market-ranking">
                <h3><Icon size={14} className={`market-${tone}`} aria-hidden="true" />{label}</h3>
                <ol>
                  {groups[side].map(({ quote: entry, change }, i) => (
                    <li key={entry.symbol}>
                      <button type="button" data-selected={entry.symbol === quote.symbol} aria-pressed={entry.symbol === quote.symbol} aria-controls="market-index-preview"
                        onClick={(event) => {
                          setPreviewSymbol(entry.symbol);
                          if (event.detail === 0 || matchMedia("(max-width: 719px)").matches) {
                            requestAnimationFrame(() => {
                              focusPanel.current?.focus({ preventScroll: true });
                              focusPanel.current?.scrollIntoView({ block: "nearest" });
                            });
                          }
                        }}>
                        <span className="market-rank-number" aria-hidden="true">{i + 1}</span>
                        <span className="market-rank-name"><span aria-hidden="true">{entry.flag}</span> {entry.name}</span>
                        <span className={`market-number market-${changeTone(change)}`}>{formatChange(change)}</span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <section className="market-board-focus" id="market-index-preview" ref={focusPanel} tabIndex={-1} aria-labelledby="market-index-preview-heading">
          <MarketIndexPreview quote={quote} headingId="market-index-preview-heading" />
        </section>
      </div> : <p className="market-empty">No index returns are available for this period.</p>}
    </section>
  );
}
