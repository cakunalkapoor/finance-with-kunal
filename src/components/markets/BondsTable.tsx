"use client";

import { useState } from "react";
import { BOND_YIELDS, BOND_UPDATED_AT, POLICY_RATES } from "@/lib/site-data";
import { INVESTING_BOND_URL } from "@/lib/external-links";
import {
  monthlyPointLabel,
  monthlyWindowLabel,
  monthlyHorizonSlice,
  monthlyHorizonsFor,
  type ChartView,
} from "@/lib/chart-window";
import { FONT_MONO } from "@/lib/utils";
import { MarketTrend as TrendSparkline } from "./MarketCharts";
import { MarketTableControls, QuoteDate, useMarketRows } from "./MarketTableControls";
import { MarketQuoteCard, MarketQuotePopover, MarketQuoteTrigger, useMarketQuotePopover, type QuoteStat } from "./MarketQuotePreview";
import { changeTone, marketRowId } from "./terminal-data";
import { ChangeStack } from "@/components/markets/StatStack";
import RangeBar from "@/components/markets/RangeBar";
import type { BondYield } from "@/types";

// Every row carries its own observation date. A daily source older than ten
// days needs attention even if the rest of the site was refreshed today.
const STALE_AFTER_DAYS = 10;
const REFRESHED_AT = new Date(BOND_UPDATED_AT).getTime();
const YIELD_FORMAT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const POLICY_RATE_BY_COUNTRY = new Map(
  POLICY_RATES.map((policyRate) => [policyRate.country, policyRate]),
);
const WEEKLY_HISTORY_COUNTRIES = new Set(["Taiwan", "China", "France", "Hong Kong", "Indonesia"]);

/* Every row used to read "<maturity> Treasury", which is only true of the US
   and Korea. A Bund is not a Treasury and neither is a Gilt or a JGB — on a
   table read by people who trade these, the generic label is just wrong. */
const INSTRUMENT: Record<string, string> = {
  "United States": "Treasury",
  "United Kingdom": "Gilt",
  Germany: "Bund",
  France: "OAT",
  China: "CGB",
  "Hong Kong": "HKSAR Govt Bond",
  Indonesia: "Govt Bond",
  Taiwan: "Govt Bond",
  Japan: "JGB",
  Canada: "GoC Bond",
  India: "G-Sec",
  "South Korea": "KTB",
  "South Africa": "Govt Bond",
};

function instrumentName(country: string): string {
  return INSTRUMENT[country] ?? "Govt Bond";
}

function formatYield(value: number): string {
  return `${YIELD_FORMAT.format(value)}%`;
}

function BondQuotePreview({ bond, headingId, close }: { bond: BondYield; headingId: string; close: () => void }) {
  const values = monthlyHorizonSlice(bond.trend, bond.asOf, "3M");
  const labels = values.map((_, index) => monthlyPointLabel(index, values.length, bond.asOf));
  const moves = [
    { label: "1D move", move: bond.dailyMove },
    { label: "1W move", move: bond.oneWeekMove },
    { label: "1M move", move: bond.oneMonthMove },
    { label: "1Y move", move: bond.oneYearMove },
  ].map<QuoteStat>(({ label, move }) => ({
    label,
    value: move == null ? "N/A" : `${move >= 0 ? "+" : ""}${(move * 100).toFixed(1)} bp`,
    tone: changeTone(move == null ? null : -move),
  }));
  const range = bond.low52w != null && bond.high52w != null
    ? `${formatYield(bond.low52w)} – ${formatYield(bond.high52w)}` : "Unavailable";

  return <MarketQuoteCard name={bond.country} icon={bond.flag} subtitle={`${bond.maturity} ${instrumentName(bond.country)}`}
    value={formatYield(bond.yield)} asOf={bond.asOf} asOfLabel="Yield observed" headingId={headingId}
    href={INVESTING_BOND_URL[bond.country]} close={close} source={`${bond.source} · latest yield`}
    historyLabel="3M yield history · monthly observations"
    trend={{ values, labels, ariaLabel: `Explore ${bond.country} ${bond.maturity} yield history`, format: formatYield, positiveIsUp: false }}
    stats={[...moves, { label: "52W yield range", value: range, wide: true }]} />;
}

function asOfAgeDays(asOf: string): number {
  const t = Date.parse(`${asOf}T00:00:00Z`);
  if (!Number.isFinite(t) || !Number.isFinite(REFRESHED_AT)) return 0;
  return Math.max(0, Math.round((REFRESHED_AT - t) / 86_400_000));
}

function formatAsOf(asOf: string): string {
  const [y, m, d] = asOf.split("-").map(Number);
  if (!y || !m || !d) return asOf;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

const SORTED_BOND_YIELDS = [...BOND_YIELDS].sort((a, b) =>
  a.country.localeCompare(b.country, "en"),
);

export default function BondsTable() {
  // Rows end at different asOf dates, so each computes its own window; the
  // shared strip offers only what EVERY row can draw.
  const perRow = SORTED_BOND_YIELDS.map((b) => monthlyHorizonsFor(b.trend.length, b.asOf));
  const views = perRow.length
    ? perRow.reduce((acc, hs) => acc.filter((h) => hs.includes(h)))
    : [];
  const [chartView, setChartView] = useState<ChartView>("YTD");
  const preview = useMarketQuotePopover<BondYield>();
  const view = views.includes(chartView) ? chartView : views[views.length - 1];
  const tableName = "bond yields";
  const controls = useMarketRows(SORTED_BOND_YIELDS, "rates", (row) => `${row.country} ${instrumentName(row.country)}`, [
    { label: "Country", compare: (a, b) => a.country.localeCompare(b.country, "en") },
    { label: "10Y yield: highest first", compare: (a, b) => b.yield - a.yield },
    { label: "1W move: highest first", compare: (a, b) => (b.oneWeekMove ?? -Infinity) - (a.oneWeekMove ?? -Infinity) },
  ]);

  return (
    <div className="market-panel market-detail-table">
      <div className="market-panel-head"><div><h2>Government bond yields</h2><p>Refreshed {BOND_UPDATED_AT} · latest observations, including intraday quotes · moves in basis points (bp) · monthly trends include historical averages</p></div></div>
      <MarketTableControls name={tableName} {...controls} />
      <div className="market-scroll-table" role="region" aria-label={tableName} tabIndex={0}>
        <table className="w-full text-xs" style={{ tableLayout: "fixed", minWidth: 620 }}>
          {/* Sized to sit two-up. 1D/1M/1Y move into one grouped cell rather
              than being dropped — see StatStack. */}
          <colgroup>
            <col style={{ width: "26%" }} />
            <col style={{ width: "15%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: "16%" }} />
            <col style={{ width: 192 }} />
          </colgroup>
          <thead>
            <tr
              style={{
                background: "var(--market-inset)",
                borderBottom: "1px solid var(--color-space-border)",
              }}
            >
              {["Country", "10Y Yield", "Policy Rate", "Move"].map((h) => (
                <th
                  key={h}
                  className="px-4 py-2.5 text-left font-semibold tracking-widest uppercase whitespace-nowrap"
                  style={{
                    color: "var(--color-text-muted)",
                    fontFamily: FONT_MONO,
                    fontSize: "10px",
                    letterSpacing: "0.1em",
                  }}
                >
                  {h}
                  {h === "10Y Yield" && <div className="mt-0.5 text-[9px] tracking-normal">52W range</div>}
                </th>
              ))}
              <th
                className="px-4 py-2.5 text-left font-semibold tracking-widest uppercase"
                style={{
                  color: "var(--color-text-muted)",
                  fontFamily: FONT_MONO,
                  fontSize: "10px",
                  letterSpacing: "0.1em",
                }}
              >
                <div>Trend</div>
                {/* Same window ladder as every other chart. Rows end at
                    different asOf dates, so the strip offers the intersection
                    of what each row can draw and each row slices its own. */}
                <div className="flex items-center gap-1 mt-1">
                  {views.map((v) => (
                    <button
                      key={v}
                      onClick={() => setChartView(v)}
                      aria-pressed={view === v}
                      className="px-1.5 py-0.5 rounded transition-all"
                      style={{
                        fontFamily: FONT_MONO,
                        fontSize: "10px",
                        letterSpacing: "0.08em",
                        textTransform: "none",
                        fontWeight: view === v ? 700 : 500,
                        color:
                          view === v ? "var(--color-neon-cyan)" : "var(--color-text-muted)",
                        background: view === v ? "rgba(167,139,250,0.12)" : "transparent",
                        border: `1px solid ${
                          view === v ? "var(--color-neon-cyan-dim)" : "transparent"
                        }`,
                      }}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {controls.matches.length === 0 && <tr><td colSpan={5} className="market-empty">No instruments match your filter.</td></tr>}
            {controls.matches.map((bond, i) => {
              const requested = monthlyHorizonSlice(bond.trend, bond.asOf, view);
              const firstAvailable = requested.findIndex(value => value !== null);
              const windowed = firstAvailable < 0 ? [] : requested.slice(firstAvailable);
              const policyRate = POLICY_RATE_BY_COUNTRY.get(bond.country);
              return (
              <tr
                key={bond.country} id={marketRowId("rates", bond.country)} tabIndex={-1}
                style={{
                  borderBottom:
                    i < controls.matches.length - 1
                      ? "1px solid var(--market-border)"
                      : "none",
                }}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="text-base" aria-hidden="true">{bond.flag}</span>
                    <div>
                      <MarketQuoteTrigger preview={preview} quote={bond} expanded={preview.active?.quote.country === bond.country}
                        href={INVESTING_BOND_URL[bond.country]} hrefTitle={`${bond.country} ${bond.maturity} bond yield on Investing.com`}>
                        {bond.country}
                      </MarketQuoteTrigger>
                      <div
                        style={{
                          color: "var(--color-text-muted)",
                          fontFamily: FONT_MONO,
                          fontSize: "10px",
                        }}
                      >
                        {bond.maturity} {instrumentName(bond.country)}
                      </div>
                    </div>
                  </div>
                </td>

                <td className="px-4 py-3">
                  <span
                    className="font-bold"
                    style={{
                      fontFamily: FONT_MONO,
                      color: "var(--color-neon-cyan)",
                      fontSize: "13px",
                    }}
                  >
                    {formatYield(bond.yield)}
                  </span>
                  <RangeBar value={bond.yield} range={bond} label={`${bond.country} 10Y yield`}
                    format={formatYield} showSource
                    missingReason="A current, published 52-week yield range has not been verified for this benchmark." />
                  {(() => {
                    const age = asOfAgeDays(bond.asOf);
                    const stale = age > STALE_AFTER_DAYS;
                    return (
                      <time className="market-row-date" dateTime={bond.asOf}
                        title={`${bond.source} · ${bond.cadence} series · observed ${formatAsOf(bond.asOf)}${WEEKLY_HISTORY_COUNTRIES.has(bond.country) ? " · trend includes weekly Investing.com history supplied as CSV" : ""}`}
                        style={{
                          color: stale ? "var(--market-amber)" : "var(--color-text-muted)",
                          fontFamily: FONT_MONO,
                          fontSize: "10px",
                          marginTop: "2px",
                        }}
                      >
                        {stale ? "⚠ " : ""}{formatAsOf(bond.asOf)}
                      </time>
                    );
                  })()}
                </td>

                <td className="px-4 py-3">
                  <span
                    className="font-bold"
                    title={
                      policyRate
                        ? `${policyRate.name} · ${policyRate.source} · as of ${formatAsOf(policyRate.asOf)}`
                        : undefined
                    }
                    style={{
                      fontFamily: FONT_MONO,
                      color: "var(--color-neon-purple)",
                      fontSize: "13px",
                    }}
                  >
                    {policyRate ? `${policyRate.rate.toFixed(2)}%` : "—"}
                  </span>
                  <QuoteDate asOf={policyRate?.asOf} />
                </td>

                <td className="px-4 py-3">
                  {/* Yield MOVES are percentage points, and a falling yield is
                      the friendly direction — hence raw + inverted colouring. */}
                  <ChangeStack
                    raw
                    digits={1}
                    suffix=" bp"
                    missingLabel="N/A"
                    items={[
                      { label: "1D", value: bond.dailyMove == null ? null : bond.dailyMove * 100, title: bond.dailyMove == null ? "Previous-session yield unavailable from this source." : undefined },
                      { label: "1M", value: bond.oneMonthMove == null ? null : bond.oneMonthMove * 100, title: bond.oneMonthMove == null ? "Same-source yield unavailable on or within seven days before the one-month comparison date." : undefined },
                      { label: "1Y", value: bond.oneYearMove == null ? null : bond.oneYearMove * 100, title: bond.oneYearMove == null ? "Same-source yield unavailable on or within seven days before the one-year comparison date." : undefined },
                    ]}
                  />
                </td>

                <td className="px-4 py-3">
                  {/* Each row's trend ends at its OWN asOf, which differs by a
                      couple of days across sources — and by months for the
                      OECD series — so both the window and its labels are
                      computed from the row, not the site-wide refresh date. */}
                  {firstAvailable > 0 && <div className="text-[9px] text-[var(--color-text-muted)]">Limited history</div>}
                  <TrendSparkline
                    values={windowed}
                    labels={windowed.map((_, j) =>
                      monthlyPointLabel(j, windowed.length, bond.asOf),
                    )}
                    ariaLabel={`${bond.country} 10Y yield, ${monthlyWindowLabel(windowed.length, bond.asOf)}`}
                    format={formatYield}
                    // A falling yield is the "good" direction for bond prices.
                    positiveIsUp={false}
                  />
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <MarketQuotePopover preview={preview} renderQuote={(bond, headingId, close) =>
        <BondQuotePreview key={bond.country} bond={bond} headingId={headingId} close={close} />} />
      <p className="border-t px-4 py-3 text-[10px] leading-5" style={{ color: "var(--color-text-muted)", borderColor: "var(--color-space-border)" }}>
        H/L bars show 52-week yield ranges, not bond prices. Investing.com&rsquo;s published ranges include intraday observations;
        each 52W source link gives the provider and range date. The current yield retains its own provider and observation date.
      </p>
    </div>
  );
}
