import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";
import { BOND_YIELDS, COMMODITIES, CRYPTO, DATA_UPDATED_AT, EQUITY_INDICES, FOREX_RATES, HEATMAP_INDICES } from "@/lib/site-data";
import { formatChange, formatNumber } from "@/lib/utils";
import { BenchmarkCard, BenchmarkChart } from "./MarketCharts";
import MarketIndexBoard from "./MarketIndexBoard";
import { changeTone, marketDate, marketRowId } from "./terminal-data";

const headlineIndices = [
  { symbol: "^GSPC", label: "S&P 500" },
  { symbol: "^NDX", label: "Nasdaq 100" },
  { symbol: "^GSPTSE", label: "S&P/TSX" },
  { symbol: "^FTSE", label: "FTSE 100" },
  { symbol: "^N225", label: "Nikkei 225" },
].flatMap(({ symbol, label }) => {
  const index = EQUITY_INDICES.find((quote) => quote.symbol === symbol);
  return index ? [{ index, label }] : [];
});

const focusSeries = headlineIndices.filter(({ index }) => index.symbol !== "^FTSE").map(({ index, label }) => ({
  symbol: index.symbol, name: index.name, sparkline: index.sparkline, daily: index.daily, dailyDates: index.dailyDates, label,
}));

const rankedVolatility = EQUITY_INDICES.flatMap((quote) =>
  quote.realizedVol == null ? [] : [{ ...quote, realizedVol: quote.realizedVol }],
).sort((a, b) => b.realizedVol - a.realizedVol);
const covered = HEATMAP_INDICES[0];

const watchPrices = [
  { quote: COMMODITIES.find((quote) => quote.symbol === "GC=F"), label: "Gold", detail: "Futures", prefix: "$", section: "commodities" },
  { quote: COMMODITIES.find((quote) => quote.symbol === "BZ=F"), label: "Brent crude", detail: "Futures", prefix: "$", section: "commodities" },
  { quote: FOREX_RATES.find((quote) => quote.pair === "DXY"), label: "US Dollar Index", detail: "DXY", prefix: "", section: "currencies" },
  { quote: CRYPTO.find((quote) => quote.symbol === "BTC-USD"), label: "Bitcoin", detail: "BTC/USD", prefix: "$", section: "crypto" },
].flatMap(({ quote, label, detail, prefix, section }) => quote ? [{
  label, detail, href: `#${marketRowId(section, quote.symbol)}`,
  value: `${prefix}${formatNumber(quote.value, quote.value >= 10000 ? 0 : 2)}`,
  change: formatChange(quote.dailyChange), tone: changeTone(quote.dailyChange),
  asOf: quote.dailyDates?.at(-1) ?? quote.range52wAsOf,
}] : []);

const watchRates = ["United States", "Canada"].flatMap((country) => {
  const bond = BOND_YIELDS.find((quote) => quote.country === country);
  if (!bond) return [];
  const bp = bond.dailyMove == null ? null : Math.round(bond.dailyMove * 100);
  return [{
    label: country === "Canada" ? "Canada 10Y" : "US Treasury 10Y",
    detail: "Yield", href: `#${marketRowId("rates", country)}`, value: `${formatNumber(bond.yield)}%`,
    change: bp == null ? "—" : `${bp > 0 ? "+" : ""}${bp} bp`, tone: "neutral", asOf: bond.asOf,
  }];
});

export function MarketOverview() {
  return (
    <section id="overview" className="market-overview" tabIndex={-1} aria-labelledby="market-overview-heading">
      <div className="market-page-heading">
        <div>
          <h1 id="market-overview-heading">Market overview</h1>
          <p>Global equities, rates and cross-asset performance.</p>
        </div>
        <div className="market-snapshot-badge"><CalendarDays size={15} aria-hidden="true" /> Weekly snapshot <time className="market-overview-date" dateTime={new Date(`${DATA_UPDATED_AT} UTC`).toISOString().slice(0, 10)}>· {DATA_UPDATED_AT}</time></div>
      </div>

      <MarketIndexBoard indices={EQUITY_INDICES} />

      {headlineIndices.length > 0 && <div className="market-benchmarks" aria-label="Major global indices">
        {headlineIndices.map(({ index, label }) => <BenchmarkCard key={index.symbol} index={index} label={label} />)}
      </div>}

      <div className="market-overview-grid">
        <BenchmarkChart benchmarks={focusSeries} />
        <section className="market-panel market-watchlist" aria-labelledby="watchlist-heading">
          <div className="market-panel-head"><div><h2 id="watchlist-heading">Cross-asset watchlist</h2><p>Latest saved observations</p></div></div>
          <div className="market-watch-columns" aria-hidden="true"><span>Instrument</span><span>Last</span><span>1D move</span></div>
          <ul>
            {[...watchRates, ...watchPrices].map(({ label, detail, href, value, change, tone, asOf }) => (
              <li key={href}>
                <a href={href}>
                  <span className="market-watch-name"><strong>{label}</strong><small>{detail} {asOf && <>· <time dateTime={asOf}>{marketDate(asOf).replace(/, \d{4}$/, "")}</time></>}</small></span>
                  <span className="market-number">{value}</span>
                  <span className={`market-number market-${tone}`}>{change}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {covered && <section className="market-panel" aria-labelledby="sector-preview-heading">
        <div className="market-panel-head">
          <div><h2 id="sector-preview-heading">Sector performance</h2><p>{covered.name} · 1W return</p></div>
          <a href="#sectors" className="market-panel-link">Full heatmap <ArrowRight size={15} aria-hidden="true" /></a>
        </div>
        <ul className="market-sector-preview">
          {[...covered.sectors].sort((a, b) => (b.change ?? -Infinity) - (a.change ?? -Infinity)).map(({ name, change }) =>
            <li key={name} className={`market-${changeTone(change)}`}><span>{name}</span><strong>{change == null ? "Unavailable" : formatChange(change)}</strong></li>,
          )}
        </ul>
      </section>}
    </section>
  );
}

export function MarketVolatility() {
  const high = rankedVolatility[0]?.realizedVol || 1;
  return (
    <div className="market-panel">
      <div className="market-panel-head">
        <div><h2>Market volatility</h2><p>Trailing 30-session annualized realized volatility · Yahoo Finance closes</p></div>
        <a href="#indices" className="market-panel-link">All index data <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
      {rankedVolatility.length ? <ul className="market-volatility-list">
        {rankedVolatility.map(({ name, symbol, realizedVol }) => (
          <li key={symbol}><a href={`#${marketRowId("indices", symbol)}`}>
            <span>{name}</span>
            <span className="market-volatility-bar" aria-hidden="true"><span style={{ width: `${realizedVol / high * 100}%` }} /></span>
            <strong>{realizedVol.toFixed(1)}%</strong>
          </a></li>
        ))}
      </ul> : <p className="market-empty">No realized volatility observations are available.</p>}
      <p className="market-chart-note">Standard deviation of daily log returns, annualized using 252 trading days.</p>
    </div>
  );
}

export function MarketSources() {
  return (
    <footer className="market-sources">
      <p>Weekly snapshot · Observation dates vary by instrument. Returns use the source series’ quoted currency.</p>
      <Link href="/dashboard/">Economic indicators <ArrowUpRight size={13} aria-hidden="true" /></Link>
    </footer>
  );
}
