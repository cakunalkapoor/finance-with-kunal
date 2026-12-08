#!/usr/bin/env node
// Patches src/lib/site-data.ts in-place with the latest values from Yahoo, FRED,
// Bank of Canada, and Statistics Canada dumps. Leaves manual PMI fields untouched.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

import { monthlyHistory, mergeMonthlyHistory, periodMoves } from "./bond-history.mjs";
import { monthlyLastObservations } from "./calendar-changes.mjs";

const taiwanHistory = JSON.parse(readFileSync(new URL("./taiwan-bond-history.json", import.meta.url), "utf8"));
const bondChartHistories = {
  ...JSON.parse(readFileSync(new URL("./bond-chart-histories.json", import.meta.url), "utf8")),
  Taiwan: taiwanHistory,
};

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..", "..");
const dataPath = resolve(root, "src/lib/site-data.ts");
const yahoo = JSON.parse(readFileSync(resolve(root, "src/lib/yahoo-data.json"), "utf8"));
const fred = JSON.parse(readFileSync(resolve(root, "src/lib/fred-data.json"), "utf8"));
// boc-data.json (Bank of Canada Valet) and statcan-data.json (StatCan WDS) are
// optional; tolerate their absence so the patch still runs from yahoo + fred.
let boc = { macro: {} };
try { boc = JSON.parse(readFileSync(resolve(root, "src/lib/boc-data.json"), "utf8")); } catch { /* not fetched */ }
let statcan = { macro: {} };
try { statcan = JSON.parse(readFileSync(resolve(root, "src/lib/statcan-data.json"), "utf8")); } catch { /* not fetched */ }
let eurostat = { macro: {} };
try { eurostat = JSON.parse(readFileSync(resolve(root, "src/lib/eurostat-data.json"), "utf8")); } catch { /* not fetched */ }
let bondsDump = { bonds: {} };
try { bondsDump = JSON.parse(readFileSync(resolve(root, "src/lib/bonds-data.json"), "utf8")); } catch { /* not fetched */ }
// Committed, not a fetch cache — see the _README inside the file.
let bondsManual = { bonds: {} };
try { bondsManual = JSON.parse(readFileSync(resolve(root, "src/lib/bonds-manual.json"), "utf8")); } catch { /* absent */ }

let src = readFileSync(dataPath, "utf8");
const originalSrc = src;
const bondRanges = JSON.parse(readFileSync(resolve(root, "src/lib/bond-ranges52w.json"), "utf8"));

const fetchedTimes = [yahoo.fetchedAt, fred.fetchedAt, boc.fetchedAt, statcan.fetchedAt, bondsDump.fetchedAt]
  .map((value) => Date.parse(value))
  .filter(Number.isFinite);
if (fetchedTimes.length) {
  // Site cadence is anchored to Kunal's local week, so format in site time
  // rather than UTC — a Sunday-evening PT refresh is otherwise labelled Monday.
  const SITE_TZ = "America/Vancouver";
  const fmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: SITE_TZ,
  });
  const latest = new Date(Math.max(...fetchedTimes));

  // Next briefing is the following Sunday in site time (never today, so the
  // header can't advertise a date that has already passed).
  const siteParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(latest);
  const part = (t) => siteParts.find((p) => p.type === t).value;
  const siteMidnightUTC = Date.parse(`${part("year")}-${part("month")}-${part("day")}T00:00:00Z`);
  const dowIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(part("weekday"));
  const daysUntilSunday = dowIndex === 0 ? 7 : 7 - dowIndex;
  const nextSunday = new Date(siteMidnightUTC + daysUntilSunday * 86400000);

  // nextSunday is a synthetic calendar date anchored at UTC midnight, so it
  // must be formatted in UTC — formatting it in site time would shift it back a day.
  const utcFmt = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

  src = src
    .replace(
      /export const DATA_UPDATED_AT = "[^"]+";/,
      `export const DATA_UPDATED_AT = "${fmt.format(latest)}";`,
    )
    .replace(
      /export const NEXT_BRIEFING_AT = "[^"]+";/,
      `export const NEXT_BRIEFING_AT = "${utcFmt.format(nextSunday)}";`,
    );
}

/* Strings inside an array are QUOTED. Every array this patched until now held
   numbers, so a bare join was fine; `dailyDates` is the first array of strings
   and a bare join would emit [2026-08-11, ...] — an arithmetic expression, not
   a date, and a TypeScript error at build. */
const r = (v) =>
  Array.isArray(v)
    ? `[${v.map((x) => (typeof x === "string" ? JSON.stringify(x) : String(x))).join(", ")}]`
    : String(v);

// Patch fields inside the FIRST object that contains `marker` after `marker_anchor`.
// Value semantics:
//   - Array  → rendered as "[a, b, c]"
//   - Number → rendered as "<n>"
//   - String → passed through as-is (caller is responsible for quoting / formatting)
function patchObject(anchorRegex, fields) {
  // anchorRegex must capture: $1 = body up to fields, $2 = closing }
  const match = src.match(anchorRegex);
  if (!match) return false;
  let body = match[1];
  for (const [key, val] of Object.entries(fields)) {
    if (val == null) continue;
    const valStr = r(val);
    // Match field assignment. Handles: arrays (single or multi-line), numbers,
    // and quoted strings. [\s\S] makes the array branch span newlines.
    const fieldRe = new RegExp(
      `(${key}:\\s*)(\\[[\\s\\S]*?\\]|"[^"]*"|[A-Za-z_$][\\w]*\\([^)]*\\)|-?[\\d.]+|null)`,
      "m"
    );
    if (fieldRe.test(body)) {
      body = body.replace(fieldRe, `$1${valStr}`);
      continue;
    }
    /* Key not present yet — APPEND it rather than doing nothing.
       `String.replace` with no match is a silent no-op, and this function still
       reports success, so a genuinely new field used to vanish: the fetcher
       emitted it, the patcher claimed to write it, and the site rendered
       without it. That is how `daily`/`dailyDates` would have shipped — the 1W
       tab simply never appearing, with nothing failing anywhere. */
    const indent = body.match(/\n([ \t]+)[A-Za-z_$][\w]*:/)?.[1] ?? "    ";
    const trimmed = body.replace(/\s*$/, "");
    body = `${trimmed}${trimmed.endsWith(",") ? "" : ","}\n${indent}${key}: ${valStr},`;
  }
  src = src.replace(anchorRegex, body + match[2]);
  return true;
}

function patchBySymbol(symbol, fields) {
  const escSym = symbol.replace(/[$^]/g, "\\$&");
  const re = new RegExp(`(\\{[^{}]*symbol:\\s*"${escSym}"[^{}]*?)(\\n\\s*\\})`, "s");
  return patchObject(re, fields);
}

function patchBondByCountry(country, fields) {
  const re = new RegExp(
    `(\\{[^{}]*country:\\s*"${country}"[^{}]*?maturity:\\s*"10Y"[^{}]*?)(\\n\\s*\\})`,
    "s"
  );
  return patchObject(re, fields);
}

function quoteRangeFields(rec) {
  return {
    high52w: rec.high52w ?? "null", low52w: rec.low52w ?? "null",
    range52wAsOf: JSON.stringify(rec.range52wAsOf ?? ""),
    range52wBasis: JSON.stringify("daily-closes"),
    range52wSource: JSON.stringify("Yahoo Finance · daily closes"),
    range52wSourceUrl: JSON.stringify(`https://finance.yahoo.com/quote/${encodeURIComponent(rec.symbol)}/history/`),
  };
}

function bondRangeFields(bond) {
  const range = bondRanges.bonds[bond.country];
  const gap = range ? (Date.parse(range.asOf) - Date.parse(bond.asOf)) / 86400000 : NaN;
  // Never silently reuse a range ending before a newer quote. A lagging
  // official benchmark can use the current published range with its own date.
  const available = range && gap >= 0 && gap <= 7 && range.low <= bond.value && bond.value <= range.high;
  return {
    high52w: available ? range.high : "null", low52w: available ? range.low : "null",
    range52wAsOf: JSON.stringify(available ? range.asOf : ""),
    range52wBasis: JSON.stringify("published-yield-range"),
    range52wSource: JSON.stringify("Investing.com · benchmark yields"),
    range52wSourceUrl: JSON.stringify(available ? range.sourceUrl : ""),
  };
}

if (process.argv.includes("--ranges-only")) {
  // Keep the published weekly snapshot and commentary intact for a UI-only
  // range addition; these fields come from separately retrieved daily history.
  src = originalSrc;
  for (const rec of [...yahoo.indices, ...yahoo.etfs, ...yahoo.commodities, ...yahoo.crypto, ...yahoo.forex]) {
    patchBySymbol(rec.symbol, quoteRangeFields(rec));
  }
  const block = src.match(/export const BOND_YIELDS[\s\S]*?\n\];/)?.[0] ?? "";
  for (const match of block.matchAll(/country: "([^"]+)"[\s\S]*?asOf: "([^"]+)"[\s\S]*?yield: (-?[\d.]+)/g)) {
    patchBondByCountry(match[1], bondRangeFields({ country: match[1], asOf: match[2], value: Number(match[3]) }));
  }
  writeFileSync(dataPath, src);
  console.log("Patched 52-week ranges only; published snapshot unchanged.");
  process.exit(0);
}

const stats = { equity: 0, realizedVol: 0, commodity: 0, crypto: 0, etf: 0, forex: 0, bond: 0, macro: 0 };

// EQUITY INDICES — base fields + realized vol
for (const idx of yahoo.indices || []) {
  if (patchBySymbol(idx.symbol, {
    value: idx.value, dailyChange: idx.dailyChange, weekChange: idx.weekChange,
    monthChange: idx.monthChange, ytdChange: idx.ytdChange,
    ...quoteRangeFields(idx), sparkline: idx.sparkline,
    daily: idx.daily, dailyDates: idx.dailyDates,
  })) stats.equity++;

  if (typeof idx.realizedVol === "number" &&
      patchBySymbol(idx.symbol, { realizedVol: idx.realizedVol })) {
    stats.realizedVol++;
  }
}

// COMMODITIES
for (const c of yahoo.commodities || []) {
  if (patchBySymbol(c.symbol, {
    value: c.value, dailyChange: c.dailyChange, weekChange: c.weekChange,
    monthChange: c.monthChange, ytdChange: c.ytdChange, sparkline: c.sparkline,
    daily: c.daily, dailyDates: c.dailyDates,
    ...quoteRangeFields(c),
  })) stats.commodity++;
}

// CRYPTO
for (const c of yahoo.crypto || []) {
  if (patchBySymbol(c.symbol, {
    value: c.value, dailyChange: c.dailyChange, weekChange: c.weekChange,
    monthChange: c.monthChange, ytdChange: c.ytdChange, sparkline: c.sparkline,
    daily: c.daily, dailyDates: c.dailyDates,
    ...quoteRangeFields(c),
  })) stats.crypto++;
}

// ETFs — same shape as the equity indices above, sparkline included.
for (const e of yahoo.etfs || []) {
  if (patchBySymbol(e.symbol, {
    value: e.value, dailyChange: e.dailyChange, weekChange: e.weekChange,
    monthChange: e.monthChange, ytdChange: e.ytdChange, sparkline: e.sparkline,
    daily: e.daily, dailyDates: e.dailyDates,
    ...quoteRangeFields(e),
  })) stats.etf++;
}

// FOREX
for (const fx of yahoo.forex || []) {
  if (patchBySymbol(fx.symbol, {
    value: fx.value, dailyChange: fx.dailyChange, weekChange: fx.weekChange,
    monthChange: fx.monthChange, ytdChange: fx.ytdChange, sparkline: fx.sparkline,
    daily: fx.daily, dailyDates: fx.dailyDates,
    ...quoteRangeFields(fx),
  })) stats.forex++;
}

// BONDS — three dumps can carry the same country, at very different vintages:
//   bonds-data.json  purpose-built, daily where a free feed exists (US/CA/DE/JP)
//   fred-data.json   OECD monthly, lags 1-3 months
//   boc-data.json    Bank of Canada, daily
// Take the FRESHEST observation per country. Previously this loop read only
// fred+boc, so Germany was pinned to a ~2-month-old OECD print while the daily
// ECB value sat unused in bonds-data.json, and Australia and South Africa were
// never patched at all because FRED carries no series for them.
const bondCandidates = {};
// FRED's monthly series is the only one guaranteed to span 12+ months. Keep it
// aside so a daily source with a short window (SARB holds well under a year)
// can still render a full 12-point sparkline.
const monthlyTrend = {};
// The month each `monthlyTrend` series ENDS on, so the top-up below can work out
// how far it overlaps the shorter daily series instead of assuming they align.
const monthlyTrendAsOf = {};
function considerBond(b, fallbackCadence) {
  // fred/boc dumps use `value`; bonds-data.json uses `yield`.
  const value = b.yield ?? b.value;
  if (!b?.country || value == null || !b.asOf) return;
  // Long-end series (DGS30, BD.CDN.LONG) exist only to draw the yield curve.
  // They carry the same country and asOf as that country's 10Y, so without
  // this guard the last one considered wins the merge and BOND_YIELDS — a
  // table headed "10-Year Benchmark Rates" — publishes the 30-year yield.
  if (b.curveOnly || (b.country === "Germany" && /ECB|euro-area/.test(b.source || ""))) return;
  const prev = bondCandidates[b.country];
  // ISO dates compare lexically. Strict `>` so that on an equal vintage the
  // LAST dump considered wins — bonds-data.json is applied last and is the only
  // one carrying `source`/`cadence` labels for the UI.
  if (prev && prev.asOf > b.asOf) return;

  /* Keep the trend from the source that won the headline value. A longer trend
     from an older candidate may have more points but ends at the wrong yield;
     that made four sparklines disagree with their own headline. The alignment-
     aware top-up below prepends older monthly history without replacing this
     source's current endpoint. */
  const prevTrend = Array.isArray(prev?.trend) ? prev.trend : [];
  const nextTrend = Array.isArray(b.trend) ? b.trend : [];
  const cadence = b.cadence || fallbackCadence;

  bondCandidates[b.country] = {
    country: b.country,
    value,
    asOf: b.asOf,
    source: b.source || "unknown",
    cadence,
    dailyMove: b.dailyMove,
    oneWeekMove: b.oneWeekMove ?? (b.dailySeries?.at(-1)?.date === b.asOf
      ? periodMoves(b.dailySeries, cadence).oneWeekMove : null),
    oneMonthMove: b.oneMonthMove,
    oneYearMove: b.oneYearMove,
    trend: nextTrend.length ? nextTrend : prevTrend,
  };
}
for (const b of Object.values(fred.bonds || {})) {
  if (b?.country && !b.curveOnly && Array.isArray(b.trend)) {
    monthlyTrend[b.country] = b.trend;
    monthlyTrendAsOf[b.country] = b.asOf;
  }
  considerBond(b, "monthly");
}
for (const b of Object.values(boc.bonds || {})) {
  // Canada has no FRED counterpart; retain BoC's 36-point monthly history so
  // the shorter cross-provider trend can be extended without losing windows.
  if (b?.country && !b.curveOnly && Array.isArray(b.trend)) {
    monthlyTrend[b.country] = b.trend;
    monthlyTrendAsOf[b.country] = b.asOf;
  }
  considerBond(b, "daily");
}
for (const b of Object.values(bondsDump.bonds || {})) considerBond(b, "daily");

// Join history by calendar month before replacing any headline date. Never
// append a September close to a July series and relabel July as August.
for (const b of Object.values(bondCandidates)) {
  b.trend = mergeMonthlyHistory(b.asOf,
    bondChartHistories[b.country]?.observations ?? [],
    monthlyHistory(monthlyTrend[b.country], monthlyTrendAsOf[b.country]),
    monthlyHistory(b.trend, b.asOf),
    [{ date: b.asOf, value: b.value }]);
}

// Verified published closes supplement lagging feeds. Period changes use only
// observations from this same benchmark/provider, never the fallback history.
for (const m of Object.values(bondsManual.bonds || {})) {
  const base = bondCandidates[m.country] ?? { country: m.country, trend: [], asOf: m.asOf };
  if (m.value == null || !m.asOf || base.asOf > m.asOf) continue;
  const observations = [...(m.observations || []), { date: m.asOf, value: m.value }];
  bondCandidates[m.country] = {
    ...base, value: m.value, asOf: m.asOf, source: m.source,
    cadence: "daily",
    trend: mergeMonthlyHistory(m.asOf,
      monthlyHistory(base.trend, base.asOf),
      bondChartHistories[m.country]?.observations ?? [],
      observations),
    ...periodMoves(observations),
  };
}

for (const b of Object.values(bondCandidates)) {
  if (patchBondByCountry(b.country, {
    yield: b.value,
    ...bondRangeFields(b),
    // patchObject skips null/undefined so a missing field can't blank a good
    // one — but here the ABSENCE is the fact to publish, so write it literally.
    dailyMove: b.dailyMove ?? "null",
    oneWeekMove: b.oneWeekMove ?? "null",
    oneMonthMove: b.oneMonthMove ?? "null",
    oneYearMove: b.oneYearMove ?? "null",
    trend: b.trend,
    // patchObject passes strings through verbatim — quote them here.
    asOf: `"${b.asOf}"`,
    source: `"${b.source}"`,
    cadence: `"${b.cadence}"`,
  })) stats.bond++;
}

// MACRO_SNAPSHOT — handle both TypeScript keys and JSON-formatted quoted keys.
// Restrict replacements to this export so indicator cards cannot be matched.
function patchMacro(key, value, trend) {
  if (!Number.isFinite(value)) return false;
  const start = src.indexOf("export const MACRO_SNAPSHOT:");
  const end = src.indexOf("\n};", start) + 3;
  if (start < 0 || end < start) return false;
  let block = src.slice(start, end);
  const re = new RegExp(`("?${key}"?:\\s*\\{\\s*"?value"?:\\s*)(-?[\\d.]+)`, "m");
  if (!re.test(block)) return false;
  block = block.replace(re, `$1${value}`);
  if (["up", "down", "neutral"].includes(trend)) {
    const trendRe = new RegExp(`("?${key}"?:\\s*\\{[^}]*"?trend"?:\\s*)"[^" ]+"`, "m");
    block = block.replace(trendRe, `$1"${trend}"`);
  }
  src = src.slice(0, start) + block + src.slice(end);
  return true;
}
const m = fred.macro || {};
for (const [key, series] of [["gdp", m.us_gdp_growth], ["inflation", m.us_cpi], ["jobs", m.us_unemployment], ["claims", m.us_jobless]]) {
  if (patchMacro(key, series?.value, series?.direction)) stats.macro++;
}
const brent = (yahoo.commodities || []).find((c) => c.symbol === "BZ=F");
if (brent && patchMacro("oil", brent.value, brent.weekChange > 0 ? "up" : brent.weekChange < 0 ? "down" : "neutral")) stats.macro++;

// ECONOMIC_INDICATORS — patch individual indicator cards by id.
const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function asOfToPeriod(asOf) {
  if (!asOf) return null;
  const [y, mo] = asOf.split("-");
  return `${monthNames[Number(mo) - 1]} ${y}`;
}
function asOfToFullDate(asOf) {
  if (!asOf) return null;
  const [y, mo, d] = asOf.split("-");
  return `${monthNames[Number(mo) - 1]} ${Number(d)}, ${y}`;
}
function tsLiteral(series) {
  return `[\n      ${series
    .map((p) => `{ date: "${p.date}", value: ${p.value} }`)
    .join(",\n      ")}\n    ]`;
}
// Patch one ECONOMIC_INDICATORS card. Brace-safe: the indicator object contains a
// nested `timeSeries` array (or a genTimeSeries(...) call), so we split the match
// into [scalar-field head][`timeSeries:`][value] rather than using a [^{}] anchor
// (the old anchor silently failed to match, leaving every card stale).
function patchIndicatorObject(id, fields, tsLit) {
  const re = new RegExp(
    `(\\{[^{}]*id:\\s*"${id}"[\\s\\S]*?)(timeSeries:\\s*)(\\[[\\s\\S]*?\\]|genTimeSeries\\([^)]*\\))`
  );
  const match = src.match(re);
  if (!match) return false;
  let head = match[1];
  for (const [key, val] of Object.entries(fields)) {
    if (val == null) continue;
    const fieldRe = new RegExp(`(${key}:\\s*)("[^"]*"|-?[\\d.]+)`);
    // Function replacement so `$`-sequences in field values aren't treated as backrefs.
    head = head.replace(fieldRe, (_m, p1) => p1 + r(val));
  }
  // Function replacement is REQUIRED here: `head` contains description prose that can
  // include "$3"/"$5" etc., which a string replacement would expand as capture-group
  // backreferences (e.g. "$3.19" -> injects group 3). A function returns text verbatim.
  const replacement = head + match[2] + (tsLit != null ? tsLit : match[3]);
  src = src.replace(re, () => replacement);
  return true;
}
// FRED-backed cards (monthly/quarterly history straight from the dump).
function patchEconomicIndicator(id, macroRec, { weekly = false } = {}) {
  if (!macroRec || macroRec.value == null) return false;
  let timeSeries = macroRec.timeSeries;
  // Older FRED dumps collapsed weekly ICSA dates to YYYY-MM. Reconstruct the
  // weekly observation dates from the authoritative final asOf date so chart
  // keys remain unique. New dumps already retain the full FRED date.
  if (weekly && Array.isArray(timeSeries) && timeSeries.some((point) => point.date.length < 10)) {
    const end = new Date(`${macroRec.asOf}T00:00:00Z`);
    timeSeries = timeSeries.map((point, index, all) => {
      const date = new Date(end);
      date.setUTCDate(date.getUTCDate() - (all.length - 1 - index) * 7);
      return { ...point, date: date.toISOString().slice(0, 10) };
    });
  }
  return patchIndicatorObject(id, {
    value: macroRec.value,
    previousValue: macroRec.previousValue,
    change: macroRec.change,
    direction: `"${macroRec.direction}"`,
    period: `"${weekly ? asOfToFullDate(macroRec.asOf) : asOfToPeriod(macroRec.asOf)}"`,
  }, tsLiteral(timeSeries));
}
// Yahoo-backed energy cards (Brent, NatGas): live weekly value + sparkline history.
function patchCommodityIndicator(id, rec) {
  if (process.argv.includes("--bonds-only")) return false;
  if (!rec || rec.value == null) return false;
  if (!rec.weeklyHistory?.length) throw new Error(`${id}: dated weekly observations required; fetch Yahoo again`);
  if (!rec.daily || rec.daily.length < 2 || !Number.isFinite(rec.daily[0])) {
    throw new Error(`${id}: dated weekly anchor required; fetch Yahoo again`);
  }
  const wk = Number(rec.weekChange ?? 0);
  const prev = rec.daily[0];
  return patchIndicatorObject(id, {
    value: rec.value,
    previousValue: prev,
    // EconomicChart labels `change` in the card's price unit. Store the
    // absolute move here; the percentage remains available in the prose and
    // the dedicated commodities table.
    change: +(rec.value - prev).toFixed(3),
    direction: `"${wk >= 0 ? "up" : "down"}"`,
    period: `"${asOfToFullDate(rec.asOf)}"`,
    description: JSON.stringify(`The ${asOfToFullDate(rec.asOf)} observation was $${rec.value}/${rec.symbol === "BZ=F" ? "bbl" : "MMBtu"}, with a ${wk >= 0 ? "+" : ""}${wk.toFixed(2)}% move against the prior weekly anchor. Source: Yahoo Finance (${rec.symbol}); futures-contract prices.`),
  }, tsLiteral(rec.weeklyHistory));
}
if (patchEconomicIndicator("us-cpi", m.us_cpi)) stats.macro++;
if (patchEconomicIndicator("us-ppi", m.us_ppi)) stats.macro++;
if (patchEconomicIndicator("us-jobless-claims", m.us_jobless, { weekly: true })) stats.macro++;
if (patchEconomicIndicator("us-unemployment", m.us_unemployment)) stats.macro++;
if (patchEconomicIndicator("us-gdp", m.us_gdp_growth)) stats.macro++;
// US & Canada dashboard — FRED-backed cards
if (patchEconomicIndicator("us-payrolls", m.us_payrolls)) stats.macro++;
if (patchEconomicIndicator("us-fed-funds", m.us_fed_funds)) stats.macro++;
if (patchEconomicIndicator("us-trade-balance", m.us_trade)) stats.macro++;
if (patchEconomicIndicator("us-tax-receipts", m.us_tax)) stats.macro++;
// ca-gdp moved off FRED's OECD mirror to StatCan direct — same figure (both
// give -0.04% for Q1 2026), ~2.5 weeks sooner. See the Canada block below.
if (patchEconomicIndicator("us-retail-sales", m.us_retail)) stats.macro++;
// The standalone us-10y / ca-10y cards were removed: the yield curve chart on
// each country page carries the 10Y alongside the long end, and keeping a
// separate card meant two 10Y figures on one page from different providers.
// BOND_YIELDS on /markets still uses bondCandidates.
// US & Canada dashboard — Bank of Canada Valet cards
const cm = boc.macro || {};
if (patchEconomicIndicator("ca-policy-rate", cm.ca_policy_rate)) stats.macro++;
if (patchEconomicIndicator("ca-cpi", cm.ca_cpi)) stats.macro++;
// US & Canada dashboard — Statistics Canada WDS cards
const sc = statcan.macro || {};
if (patchEconomicIndicator("ca-unemployment", sc.ca_unemployment)) stats.macro++;
if (patchEconomicIndicator("ca-trade-balance", sc.ca_trade)) stats.macro++;
if (patchEconomicIndicator("ca-payrolls", sc.ca_jobs_added)) stats.macro++;
if (patchEconomicIndicator("ca-tax-receipts", sc.ca_govt_revenue)) stats.macro++;
if (patchEconomicIndicator("ca-retail-sales", sc.ca_retail)) stats.macro++;
if (patchEconomicIndicator("ca-gdp", sc.ca_gdp)) stats.macro++;
if (patchEconomicIndicator("ca-gdp-monthly", sc.ca_gdp_monthly)) stats.macro++;
// Euro area — Eurostat direct. FRED's euro-area unemployment, industrial
// production and trade series were discontinued in 2023 but still answer with
// stale data, so Eurostat is the live source for anything euro-area.
const eu = eurostat.macro || {};
if (patchEconomicIndicator("ea-gdp", eu.ea_gdp)) stats.macro++;
if (patchEconomicIndicator("ea-hicp", eu.ea_hicp)) stats.macro++;
const brentCommodity = (yahoo.commodities || []).find((c) => c.symbol === "BZ=F");
const natgasCommodity = (yahoo.commodities || []).find((c) => c.symbol === "NG=F");
if (patchCommodityIndicator("brent-oil", brentCommodity)) stats.macro++;
if (patchCommodityIndicator("natural-gas", natgasCommodity)) stats.macro++;

// ── YIELD CURVES ─────────────────────────────────────────────────────────────
// Both legs of a curve MUST come from one provider on one observation date.
// The spread is a difference between the two, so pairing a Yahoo 10Y with a
// FRED 30Y would report a spread neither source published — the same failure
// the bondCandidates merge exists to prevent, but worse, because the error
// lands in a derived number rather than a quoted one.
//   US     → FRED DGS10 / DGS30
//   Canada → BoC Valet 10YR / LONG. Canada has no 30Y constant maturity; the
//            long-end benchmark is "long-term" (currently ~30Y, not fixed), so
//            it is labelled "Long" rather than asserted to be 30Y.
const CURVES = [
  {
    country: "United States", flag: "🇺🇸",
    short: { key: "us10y", label: "10Y", name: "the 10-year Treasury", from: fred.bonds },
    long:  { key: "us30y", label: "30Y", name: "the 30-year Treasury", from: fred.bonds },
    source: "Source: FRED (DGS10, DGS30), daily.",
  },
  {
    country: "Canada", flag: "🇨🇦",
    short: { key: "ca10y", label: "10Y",  name: "the 10-year benchmark", from: boc.bonds },
    long:  { key: "ca30y", label: "Long", name: "the long-term benchmark", from: boc.bonds },
    source: "Source: Bank of Canada Valet (10-year and long-term benchmark bond yields), daily.",
  },
];

function tenorTs(t, series, indent) {
  const pts = series
    .map(p => `${indent}    { date: "${p.date}", value: ${p.value} }`)
    .join(",\n");
  return `{
${indent}  label: "${t.label}",
${indent}  name: "${t.name}",
${indent}  value: ${series.at(-1).value},
${indent}  series: [
${pts},
${indent}  ],
${indent}}`;
}

const curveBlocks = [];
for (const cfg of process.argv.includes("--bonds-only") ? [] : CURVES) {
  const s = (cfg.short.from || {})[cfg.short.key];
  const l = (cfg.long.from || {})[cfg.long.key];
  // Never invent calendar labels for an undated sparkline, or pair two
  // different observation dates. Old caches must be fetched again.
  if (!s?.dailySeries?.length || !l?.dailySeries?.length) {
    throw new Error(`Yield curve ${cfg.country}: dated observations required; fetch FRED and BoC again`);
  }
  const longByDate = new Map(l.dailySeries.map(p => [p.date, p.value]));
  const paired = s.dailySeries.filter(p => longByDate.has(p.date)).sort((a, b) => a.date.localeCompare(b.date));
  if (!paired.length) throw new Error(`Yield curve ${cfg.country}: no common observation date`);
  const shortSeries = monthlyLastObservations(paired).slice(-48);
  const longSeries = shortSeries.map(p => ({ date: p.date, value: longByDate.get(p.date) }));
  const asOf = shortSeries.at(-1).date;
  curveBlocks.push(`  {
    country: ${JSON.stringify(cfg.country)},
    flag: "${cfg.flag}",
    asOf: "${asOf}",
    spreadBps: ${Math.round((longSeries.at(-1).value - shortSeries.at(-1).value) * 100)},
    short: ${tenorTs(cfg.short, shortSeries, "    ")},
    long: ${tenorTs(cfg.long, longSeries, "    ")},
    source: ${JSON.stringify(cfg.source)},
  }`);
  stats.yieldCurve = (stats.yieldCurve || 0) + 1;
}

if (curveBlocks.length) {
  src = src.replace(
    /export const YIELD_CURVES: YieldCurve\[\] = \[[\s\S]*?\n?\];/,
    `export const YIELD_CURVES: YieldCurve[] = [\n${curveBlocks.join(",\n")},\n];`
  );
}

if (process.argv.includes("--bonds-only")) {
  const pattern = /export const BOND_YIELDS[\s\S]*?\n\];/;
  src = originalSrc.replace(pattern, src.match(pattern)[0]);
}
const bondRefresh = new Date(bondsDump.fetchedAt || bondsManual.readAt);
if (Number.isFinite(bondRefresh.getTime())) {
  const label = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/Vancouver" }).format(bondRefresh);
  src = src.replace(/export const BOND_UPDATED_AT = "[^"]+";/, `export const BOND_UPDATED_AT = "${label}";`);
}
writeFileSync(dataPath, src);
console.log("patched site-data.ts:", stats);
