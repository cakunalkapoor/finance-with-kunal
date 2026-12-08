"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import { formatChange, getChangeColor, FONT_MONO } from "@/lib/utils";
import {
  labelsFor,
  seriesFor,
  viewsFor,
  windowLabel,
  filterByHorizon,
  type ChartView,
} from "@/lib/chart-window";
import { MarketTrend as TrendSparkline } from "./MarketCharts";
import { MarketTableControls, QuoteDate, useMarketRows } from "./MarketTableControls";
import { MarketQuoteDetails, MarketQuotePopover, MarketQuoteTrigger, useMarketQuotePopover } from "./MarketQuotePreview";
import { marketDate, marketRowId } from "./terminal-data";
import ChartViewTabs from "@/components/markets/ChartViewTabs";
import { ChangeStack } from "@/components/markets/StatStack";
import RangeBar from "@/components/markets/RangeBar";
import type { MarketRange52w } from "@/types";

/* Shared table for the single-series asset classes — commodities, currencies
   and crypto. They differ only in what the secondary label says (unit, pair,
   symbol) and how the price is formatted, so they pass rows in this shape
   rather than each maintaining its own near-identical table. */

export interface AssetRow {
  key: string;
  icon: string;
  name: string;
  /** Secondary line under the name: "USD/bbl", "EUR/USD", "BTC-USD". */
  sub: string;
  /** Preformatted, because $84.62, 1.3421 and 99.66 all want different rules. */
  price: string;
  /** Whether a rising quote means the named asset is strengthening. */
  positiveIsUp?: boolean;
  value: number;
  range52w?: MarketRange52w;
  rangeUnavailableReason?: string;
  dailyChange: number | null;
  weekChange: number | null;
  monthChange: number;
  ytdChange: number;
  sparkline: number[];
  /** Actual dated observations for assets with a different history cadence. */
  datedHistory?: { date: string; value: number }[];
  /** 1W window — six daily closes and their dates. See IndexQuote.daily. */
  daily?: number[];
  dailyDates?: string[];
  /** Outbound quote page, when there is one for this instrument. */
  href?: string;
  hrefTitle?: string;
}

const TH_STYLE: CSSProperties = {
  color: "var(--color-text-muted)",
  fontFamily: FONT_MONO,
  fontSize: "10px",
  letterSpacing: "0.1em",
};

export default function AssetTable({
  title,
  section,
  subtitle,
  rows,
  rangeNote,
  formatTooltip = (n) => n.toFixed(2),
}: {
  title: string;
  section: string;
  subtitle: string;
  rows: AssetRow[];
  rangeNote?: string;
  formatTooltip?: (value: number, row: AssetRow) => string;
}) {
  const [chartView, setChartView] = useState<ChartView>("YTD");
  const preview = useMarketQuotePopover<AssetRow>();

  // 1W only when every row can draw it — see EquityMarketsTable.
  const views = viewsFor(rows.filter((r) => !r.datedHistory).every((r) => (r.daily?.length ?? 0) >= 2));
  const headerDays = rows[0]?.dailyDates;
  const tableName = title.toLowerCase();
  const controls = useMarketRows(rows, section, (row) => `${row.name} ${row.key} ${row.sub}`, [
    { label: "Name", compare: (a, b) => a.name.localeCompare(b.name, "en") },
    { label: "1W return: highest first", compare: (a, b) => (b.weekChange ?? -Infinity) - (a.weekChange ?? -Infinity) },
    { label: "YTD return: highest first", compare: (a, b) => b.ytdChange - a.ytdChange },
  ]);

  return (
    <div className="market-panel market-detail-table">
      <div className="market-panel-head"><div><h2>{title}</h2><p>{subtitle}</p></div></div>
      <MarketTableControls name={tableName} {...controls} />
      <div className="market-scroll-table" role="region" aria-label={tableName} tabIndex={0}>
        <table className="w-full text-xs" style={{ tableLayout: "fixed", minWidth: 620 }}>
          {/* Keep trend charts the same size; narrow tables scroll horizontally. */}
          <colgroup>
            <col style={{ width: "31%" }} />
            <col style={{ width: "20%" }} />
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
              {["Name", "Last", "Change"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2.5 text-left font-semibold tracking-widest uppercase whitespace-nowrap"
                  style={TH_STYLE}
                >
                  {h}
                  {h === "Last" && <div className="mt-0.5 text-[9px] tracking-normal">52W range</div>}
                </th>
              ))}
              <th className="px-4 py-2.5 text-left" style={TH_STYLE}>
                <ChartViewTabs views={views} value={chartView} onChange={setChartView} />
                <div
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.05em",
                    marginTop: "3px",
                    textTransform: "none",
                  }}
                >
                  {chartView === "1W" && rows.some(row => row.datedHistory)
                    ? "7 days to each quote date" : windowLabel(chartView, 156, headerDays)}
                </div>
              </th>
            </tr>
          </thead>

          <tbody>
            {controls.matches.length === 0 && <tr><td colSpan={4} className="market-empty">No instruments match your filter.</td></tr>}
            {controls.matches.map((row, i) => {
              const format = (value: number) => formatTooltip(value, row);
              const dated = row.datedHistory ? filterByHorizon(row.datedHistory, chartView) : undefined;
              const slice = dated ? dated.map((point) => point.value) : seriesFor(chartView, row.sparkline, row.daily);
              return (
                <tr
                  key={row.key} id={marketRowId(section, row.key)} tabIndex={-1}
                  style={{
                    borderBottom:
                      i < controls.matches.length - 1 ? "1px solid var(--market-border)" : "none",
                  }}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-base" aria-hidden="true">{row.icon}</span>
                      <div className="min-w-0">
                        <MarketQuoteTrigger preview={preview} quote={row} expanded={preview.active?.quote.key === row.key}
                          href={row.href} hrefTitle={row.hrefTitle}>{row.name}</MarketQuoteTrigger>
                        <div
                          style={{
                            color: "var(--color-text-muted)",
                            fontFamily: FONT_MONO,
                            fontSize: "10px",
                          }}
                        >
                          {row.sub}
                        </div>
                      </div>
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
                      {row.price}
                    </span>
                    <div
                      className={`font-semibold ${row.dailyChange == null ? "" : getChangeColor(row.dailyChange, row.positiveIsUp)}`}
                      style={{ fontFamily: FONT_MONO, fontSize: "10px" }}
                    >
                      {row.dailyChange == null ? "—" : formatChange(row.dailyChange)} 1D
                    </div>
                    <QuoteDate asOf={row.datedHistory?.at(-1)?.date ?? row.dailyDates?.at(-1)} />
                    <RangeBar value={row.value} range={row.range52w ?? {}} label={`${row.name} (${row.sub})`}
                      format={format} missingReason={row.rangeUnavailableReason} positiveIsUp={row.positiveIsUp} />
                  </td>

                  <td className="px-4 py-3">
                    <ChangeStack
                      positiveIsUp={row.positiveIsUp}
                      items={[
                        { label: "1W", value: row.weekChange },
                        { label: "1M", value: row.monthChange },
                        { label: "YTD", value: row.ytdChange },
                      ]}
                    />
                  </td>

                  <td className="px-4 py-3">
                    {dated && dated.length < 2 ? (
                      <span style={{ color: "var(--color-text-muted)" }}>History unavailable</span>
                    ) : <TrendSparkline
                      values={slice}
                      labels={dated ? dated.map((point) => point.date) : labelsFor(chartView, slice.length, row.dailyDates)}
                      ariaLabel={`${row.name}, ${dated ? `${dated[0].date} to ${dated.at(-1)!.date}` : windowLabel(chartView, 156, row.dailyDates)}`}
                      format={format}
                      positiveIsUp={row.positiveIsUp}
                    />}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <MarketQuotePopover preview={preview} renderQuote={(row, headingId, close) => {
        const dated = row.datedHistory && filterByHorizon(row.datedHistory, "3M");
        const subtitle = row.positiveIsUp === false ? `${row.sub} · Higher quote means a weaker local currency` : row.sub;
        return <MarketQuoteDetails quote={{ ...row, ...row.range52w, symbol: row.key, flag: row.icon }}
          name={row.name} subtitle={subtitle} price={row.price} asOf={row.datedHistory?.at(-1)?.date ?? row.dailyDates?.at(-1)}
          headingId={headingId} href={row.href} close={close} format={(value) => formatTooltip(value, row)}
          positiveIsUp={row.positiveIsUp}
          history={dated && { values: dated.map(({ value }) => value), labels: dated.map(({ date }) => marketDate(date)) }}
          source={dated ? row.range52w?.range52wSource : undefined} />;
      }} />
      <p className="border-t px-4 py-3 text-[10px] leading-5" style={{ color: "var(--color-text-muted)", borderColor: "var(--color-space-border)" }}>
        {rangeNote ?? "52W bars show daily closing highs and lows over 52 calendar weeks, in the row’s quoted units. Source: Yahoo Finance. A full range is shown as unavailable when it cannot be verified."}
      </p>
    </div>
  );
}
