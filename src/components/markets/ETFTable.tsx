"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ETFS } from "@/lib/site-data";
import { yahooEtfUrl } from "@/lib/external-links";
import { formatChange, getChangeColor, FONT_MONO } from "@/lib/utils";
import {
  labelsFor,
  seriesFor,
  viewsFor,
  windowLabel,
  type ChartView,
} from "@/lib/chart-window";
import { MarketTrend as TrendSparkline } from "./MarketCharts";
import { MarketTableControls, QuoteDate, useMarketRows } from "./MarketTableControls";
import { marketRowId } from "./terminal-data";
import ChartViewTabs from "@/components/markets/ChartViewTabs";
import { ChangeStack } from "@/components/markets/StatStack";
import RangeBar from "@/components/markets/RangeBar";
import type { CSSProperties } from "react";
import type { ETF } from "@/types";

const TH_STYLE: CSSProperties = {
  color: "var(--color-text-muted)",
  fontFamily: FONT_MONO,
  fontSize: "10px",
  letterSpacing: "0.1em",
};

/* Grouped by where the fund is listed, then ordered alphabetically by ticker inside each
   group — never by return, since a ranked fund list reads as a recommendation. */
const GROUPS: { listing: ETF["listing"]; label: string; flag: string }[] = [
  { listing: "Canada", label: "Listed in Canada", flag: "🇨🇦" },
  { listing: "United States", label: "Listed in the US", flag: "🇺🇸" },
];

const COLUMN_COUNT = 4;

export default function ETFTable() {
  const [chartView, setChartView] = useState<ChartView>("YTD");

  // 1W only when every row can draw it — see EquityMarketsTable.
  const views = viewsFor(ETFS.every((r) => (r.daily?.length ?? 0) >= 2));
  const headerDays = ETFS[0]?.dailyDates;
  const tableName = "ETFs";
  const controls = useMarketRows(ETFS, "etfs", (row) => `${row.ticker} ${row.symbol} ${row.name} ${row.listing} ${row.exposure} ${row.currency} ${row.hedged ? "hedged" : ""}`, [
    { label: "Ticker", compare: (a, b) => a.ticker.localeCompare(b.ticker, "en") },
    { label: "1W return: highest first", compare: (a, b) => b.weekChange - a.weekChange },
    { label: "YTD return: highest first", compare: (a, b) => b.ytdChange - a.ytdChange },
  ]);

  return (
    <div className="market-panel market-detail-table">
      <div className="market-panel-head"><div><h2>ETFs</h2><p>Grouped by listing market · sorting applies within each market · Yahoo Finance closes</p></div></div>
      <MarketTableControls name={tableName} {...controls} />
      <div className="market-scroll-table" role="region" aria-label={tableName} tabIndex={0}>
        <table className="w-full text-xs" style={{ tableLayout: "fixed", minWidth: 620 }}>
          {/* Sized to sit two-up with the equity table. Exposure moves into the
              fund cell and the three periods share one cell, so a half-width
              card fits without losing anything. */}
          <colgroup>
            <col style={{ width: "34%" }} />
            <col style={{ width: "19%" }} />
            <col style={{ width: "17%" }} />
            <col style={{ width: 192 }} />
          </colgroup>
          <thead>
            <tr
              style={{
                background: "var(--market-inset)",
                borderBottom: "1px solid var(--color-space-border)",
              }}
            >
              {["Fund", "Last", "Change"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2.5 text-left font-semibold tracking-widest uppercase whitespace-nowrap"
                  style={TH_STYLE}
                >
                  {h}
                  {h === "Last" && <div className="mt-0.5 text-[9px] tracking-normal">52W range</div>}
                </th>
              ))}

              {/* Chart column with the shared 1W / 3M / 6M / YTD / 2Y / 3Y toggle */}
              <th className="px-4 py-2.5 text-left" style={TH_STYLE}>
                <ChartViewTabs views={views} value={chartView} onChange={setChartView} />
                {/* Every row shares one window, so name the span once here. */}
                <div
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.05em",
                    marginTop: "3px",
                    textTransform: "none",
                  }}
                >
                  {windowLabel(chartView, 156, headerDays)}
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {controls.matches.length === 0 && <tr><td colSpan={4} className="market-empty">No instruments match your filter.</td></tr>}
            {GROUPS.map(({ listing, label, flag }) => {
              const rows = controls.matches.filter((e) => e.listing === listing);
              if (rows.length === 0) return null;

              return [
                <tr key={label} style={{ background: "var(--market-inset)" }}>
                  <td
                    colSpan={COLUMN_COUNT}
                    className="px-4 py-2 font-semibold uppercase"
                    style={{
                      ...TH_STYLE,
                      color: "var(--color-text-secondary)",
                      borderTop: "1px solid var(--color-space-border)",
                      borderBottom: "1px solid var(--color-space-border)",
                    }}
                  >
                    {flag} {label}
                  </td>
                </tr>,

                ...rows.map((etf, i) => (
                  <tr
                    key={etf.symbol} id={marketRowId("etfs", etf.symbol)} tabIndex={-1}
                    style={{
                      borderBottom:
                        i < rows.length - 1 ? "1px solid var(--market-border)" : "none",
                    }}
                  >
                    {/* Ticker — opens the quote on Yahoo, which is also the price source */}
                    <td className="px-4 py-3">
                      <a
                        href={yahooEtfUrl(etf.symbol)}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${etf.ticker} on Yahoo Finance`}
                        className="group inline-flex items-center gap-1 font-semibold text-[var(--color-text-primary)] transition-colors hover:text-[var(--color-neon-cyan)]"
                      >
                        <span
                          className="underline-offset-2 group-hover:underline"
                          style={{ fontFamily: FONT_MONO }}
                        >
                          {etf.ticker}
                        </span>
                        <ArrowUpRight
                          size={11}
                          strokeWidth={2.5}
                          className="opacity-35 transition-opacity group-hover:opacity-100"
                          aria-hidden
                        />
                      </a>
                      <div
                        style={{
                          color: "var(--color-text-muted)",
                          fontFamily: FONT_MONO,
                          fontSize: "10px",
                        }}
                      >
                        {etf.name}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <span
                          className="rounded px-1 py-0.5"
                          style={{
                            background: "var(--market-inset)",
                            color: "var(--color-text-secondary)",
                            fontFamily: FONT_MONO,
                            fontSize: "9px",
                          }}
                        >
                          {etf.exposure}
                        </span>
                        {etf.hedged && (
                          <span
                            className="ml-1.5 rounded px-1 py-0.5"
                            title="Currency-hedged share class — returns strip out the CAD/USD move"
                            style={{
                              background: "var(--market-active)",
                              color: "var(--market-amber)",
                              fontFamily: FONT_MONO,
                              fontSize: "9px",
                            }}
                          >
                            HEDGED
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className="font-bold"
                        style={{
                          fontFamily: FONT_MONO,
                          color: "var(--color-text-primary)",
                          fontSize: "13px",
                        }}
                      >
                        {etf.value.toFixed(2)}
                      </span>
                      <span
                        className="ml-1"
                        style={{
                          color: "var(--color-text-muted)",
                          fontFamily: FONT_MONO,
                          fontSize: "10px",
                        }}
                      >
                        {etf.currency}
                      </span>
                      <div
                        className={`font-semibold ${getChangeColor(etf.dailyChange)}`}
                        style={{ fontFamily: FONT_MONO, fontSize: "10px" }}
                      >
                        {formatChange(etf.dailyChange)} 1D
                      </div>
                      <QuoteDate asOf={etf.dailyDates?.at(-1)} />
                      <RangeBar value={etf.value} range={etf} label={`${etf.ticker} (${etf.currency})`} format={(n) => n.toFixed(2)} />
                    </td>

                    <td className="px-4 py-3">
                      <ChangeStack
                        items={[
                          { label: "1W", value: etf.weekChange },
                          { label: "1M", value: etf.monthChange },
                          { label: "YTD", value: etf.ytdChange },
                        ]}
                      />
                    </td>

                    <td className="px-4 py-3">
                      {(() => {
                        const slice = seriesFor(chartView, etf.sparkline, etf.daily);
                        return (
                          <TrendSparkline
                            values={slice}
                            labels={labelsFor(chartView, slice.length, etf.dailyDates)}
                            ariaLabel={`${etf.ticker} price, ${windowLabel(chartView, 156, etf.dailyDates)}`}
                          />
                        );
                      })()}
                    </td>
                  </tr>
                )),
              ];
            })}
          </tbody>
        </table>
      </div>

      <p
        className="px-4 py-3 leading-5"
        style={{
          color: "var(--color-text-muted)",
          fontSize: "11px",
          borderTop: "1px solid var(--color-space-border)",
        }}
      >
        Listed for reference, not as recommendations, and not investment advice. Canadian and US
        funds are quoted in their own listing currency and are not directly comparable: VSP hedges
        the CAD/USD move that VFV leaves in, which is most of the gap between their returns.
        {" "}52W bars show daily closing highs and lows over 52 calendar weeks, in each fund&rsquo;s quoted currency. Source: Yahoo Finance.
      </p>
    </div>
  );
}
