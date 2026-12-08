"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { labelsFor, seriesFor } from "@/lib/chart-window";
import { formatChange, formatNumber } from "@/lib/utils";
import type { IndexQuote, MarketRange52w } from "@/types";
import { MarketTrend } from "./MarketCharts";
import { changeTone, marketDate, marketRowId } from "./terminal-data";
import "./market-quote-preview.css";

export const INDEX_RETURN_PERIODS = [
  { label: "1D", key: "dailyChange" },
  { label: "1W", key: "weekChange" },
  { label: "1M", key: "monthChange" },
  { label: "YTD", key: "ytdChange" },
] as const;

function indexPrice(value: number) {
  return formatNumber(value, value > 10000 ? 0 : 2);
}

type QuoteTrend = Omit<ComponentProps<typeof MarketTrend>, "expanded">;
export type QuoteStat = { label: string; value: string; tone?: ReturnType<typeof changeTone>; wide?: boolean };

export function MarketQuoteCard({
  name, icon, subtitle, value, asOf, asOfLabel, headingId, href, close,
  historyLabel, trend, stats, source,
}: {
  name: string;
  icon?: string;
  subtitle: string;
  value: string;
  asOf?: string;
  asOfLabel: string;
  headingId: string;
  href?: string;
  close?: () => void;
  historyLabel: string;
  trend: QuoteTrend;
  stats: QuoteStat[];
  source: string;
}) {
  return (
    <div className="market-quote-content">
      <div className="market-board-focus-title">
        <div>
          <h3 id={headingId}>{icon && <span aria-hidden="true">{icon} </span>}{name}</h3>
          <p>{subtitle}</p>
        </div>
        <div className="market-quote-actions">
          {href && <a className="market-quote-link" href={href}
            target={href.startsWith("#") ? undefined : "_blank"}
            rel={href.startsWith("#") ? undefined : "noopener noreferrer"}
            onClick={close}>Full quote <ArrowUpRight size={14} aria-hidden="true" /></a>}
          {close && <button type="button" className="market-quote-close" aria-label="Close quote preview" onClick={close}><X size={16} aria-hidden="true" /></button>}
        </div>
      </div>
      <div className="market-focus-price">
        <strong>{value}</strong>
        <span>{asOfLabel} {asOf && <>· <time dateTime={asOf}>{marketDate(asOf)}</time></>}</span>
      </div>
      <div className="market-focus-trend">
        <h4>{historyLabel}</h4>
        <MarketTrend {...trend} expanded />
      </div>
      <dl className="market-focus-stats">
        {stats.map(({ label, value, tone, wide }) => (
          <div key={label} className={wide ? "market-focus-stat-wide" : undefined}>
            <dt>{label}</dt>
            <dd className={tone ? `market-${tone}` : undefined}>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="market-focus-source">{source}</p>
    </div>
  );
}

type PriceQuote = Pick<IndexQuote, "symbol" | "value" | "realizedVol"> & MarketRange52w & {
  flag?: string;
  sparkline: (number | null)[];
} & Record<(typeof INDEX_RETURN_PERIODS)[number]["key"], number | null>;

export function MarketQuoteDetails({
  quote, name, subtitle, asOf, asOfLabel, headingId, href, close, price, history,
  format = indexPrice, historyLabel, source = "Yahoo Finance · weekly refresh",
  positiveIsUp = true,
}: {
  quote: PriceQuote;
  name: string;
  subtitle: string;
  asOf?: string;
  asOfLabel?: string;
  headingId: string;
  href?: string;
  close?: () => void;
  price?: string;
  history?: Pick<QuoteTrend, "values" | "labels">;
  format?: (value: number) => string;
  historyLabel?: string;
  source?: string;
  positiveIsUp?: boolean;
}) {
  const assessments = quote.range52wBasis === "daily-assessments";
  const values = history?.values ?? seriesFor("3M", quote.sparkline);
  const labels = history?.labels ?? labelsFor("3M", values.length, undefined, asOf);
  const stats: QuoteStat[] = INDEX_RETURN_PERIODS.map(({ label, key }) => {
    const change = quote[key];
    return {
      label: `${label} ${positiveIsUp ? "return" : "quote move"}`,
      value: change != null && Number.isFinite(change) ? formatChange(change) : "—",
      tone: changeTone(change == null || positiveIsUp ? change : -change),
    };
  });
  stats.push({
    label: assessments ? "52W assessment range" : "52W closing range",
    value: quote.low52w != null && quote.high52w != null ? `${format(quote.low52w)} – ${format(quote.high52w)}` : "Unavailable",
    wide: true,
  });
  if (quote.realizedVol != null) {
    stats.push({ label: "30D realized vol.", value: `${quote.realizedVol.toFixed(1)}%`, wide: true });
  }

  return <MarketQuoteCard key={quote.symbol} name={name} icon={quote.flag} subtitle={subtitle}
    value={price ?? format(quote.value)} asOf={asOf} asOfLabel={asOfLabel ?? (assessments ? "Assessment" : "Close")}
    headingId={headingId} href={href} close={close} source={source}
    historyLabel={historyLabel ?? (assessments ? "3M assessment history" : "3M closing history")}
    trend={{ values, labels, ariaLabel: `Explore ${name} historical ${assessments ? "assessments" : "closes"}`, format, positiveIsUp }}
    stats={stats} />;
}

export function MarketIndexPreview({
  quote, headingId, href = `#${marketRowId("indices", quote.symbol)}`, close,
}: {
  quote: IndexQuote;
  headingId: string;
  href?: string;
  close?: () => void;
}) {
  return <MarketQuoteDetails quote={quote} name={quote.name}
    subtitle={`${quote.symbol} · ${quote.region}`} asOf={quote.dailyDates?.at(-1)}
    headingId={headingId} href={href} close={close} />;
}

function positionPreview(panel: HTMLElement, anchor: HTMLElement) {
  const target = anchor.getBoundingClientRect();
  const width = panel.offsetWidth;
  const height = panel.offsetHeight;
  const gutter = 12;
  const gap = 8;
  const maxLeft = document.documentElement.clientWidth - width - gutter;
  const maxTop = window.innerHeight - height - gutter;
  let left = target.right + gap;
  let top = target.top - 12;

  if (left > maxLeft) {
    const before = target.left - width - gap;
    left = before >= gutter ? before : target.left;
    if (before < gutter) {
      const fitsBelow = target.bottom + gap <= maxTop;
      top = fitsBelow ? target.bottom + gap : target.top - height - gap;
    }
  }

  panel.style.left = `${Math.max(gutter, Math.min(left, maxLeft))}px`;
  panel.style.top = `${Math.max(gutter, Math.min(top, maxTop))}px`;
}

type ActivePreview<T> = { quote: T; anchor: HTMLElement; pinned: boolean };

export function useMarketQuotePopover<T>() {
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState<ActivePreview<T> | null>(null);

  function retain() {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }

  function show(quote: T, anchor: HTMLElement, pinned = false) {
    retain();
    setActive((current) => current?.pinned && !pinned ? current : { quote, anchor, pinned });
  }

  function close() {
    retain();
    const element = panel.current;
    if (element?.matches(":popover-open")) element.hidePopover();
    setActive(null);
  }

  function leave() {
    retain();
    if (active?.pinned) return;
    timer.current = setTimeout(close, 260);
  }

  useLayoutEffect(() => {
    const element = panel.current;
    if (!element || !active) return;
    if (!element.matches(":popover-open")) element.showPopover();
    const reposition = () => positionPreview(element, active.anchor);
    reposition();
    if (active.pinned) element.focus({ preventScroll: true });
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    const resize = new ResizeObserver(reposition);
    resize.observe(element);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
    };
  }, [active]);

  useEffect(() => () => {
    if (timer.current !== null) clearTimeout(timer.current);
  }, []);

  return { id, panel, active, show, retain, leave, close };
}

export function MarketQuoteTrigger<T>({
  preview, quote, expanded, children, href, hrefTitle,
}: {
  preview: ReturnType<typeof useMarketQuotePopover<T>>;
  quote: T;
  expanded: boolean;
  children: ReactNode;
  href?: string;
  hrefTitle?: string;
}) {
  return (
    <div className="market-quote-trigger-group">
      <button type="button" className="market-quote-trigger"
        aria-haspopup="dialog" aria-controls={preview.id} aria-expanded={expanded}
        onPointerEnter={(event) => { if (event.pointerType === "mouse") preview.show(quote, event.currentTarget); }}
        onPointerLeave={preview.leave}
        onClick={(event) => preview.show(quote, event.currentTarget, true)}>{children}</button>
      {href && <a href={href} target="_blank" rel="noopener noreferrer"
        className="market-quote-source-link" aria-label={hrefTitle ?? "Full quote"} title={hrefTitle}>
        <ArrowUpRight size={13} aria-hidden="true" />
      </a>}
    </div>
  );
}

export function MarketQuotePopover<T>({
  preview, renderQuote,
}: {
  preview: ReturnType<typeof useMarketQuotePopover<T>>;
  renderQuote: (quote: T, headingId: string, close: () => void) => ReactNode;
}) {
  const { id, panel, active, retain, leave, close } = preview;
  return (
    <div
      className="market-quote-popover" id={id} ref={panel}
      popover="auto" role="dialog" tabIndex={-1} aria-labelledby={`${id}-heading`}
      onPointerEnter={retain} onPointerLeave={leave}
      onToggle={(event) => { if (event.newState === "closed") close(); }}
    >
      {active && renderQuote(active.quote, `${id}-heading`, close)}
    </div>
  );
}
