import MarketTicker from "@/components/markets/MarketTicker";
import EquityMarketsTable from "@/components/markets/EquityMarketsTable";
import BondsTable from "@/components/markets/BondsTable";
import CommoditiesTable from "@/components/markets/CommoditiesTable";
import CryptoTable from "@/components/markets/CryptoTable";
import ForexTable from "@/components/markets/ForexTable";
import ETFTable from "@/components/markets/ETFTable";
import MarketHeatmap from "@/components/markets/MarketHeatmap";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { usdQuotedPair } from "@/lib/forex-quotes";
import { BOND_YIELDS, COMMODITIES, CRYPTO, DATA_UPDATED_AT, EQUITY_INDICES, ETFS, FOREX_RATES } from "@/lib/site-data";
import MarketTerminal from "@/components/markets/MarketTerminal";
import { MarketOverview, MarketSources, MarketVolatility } from "@/components/markets/MarketOverview";
import { marketRowId, type MarketSearchItem } from "@/components/markets/terminal-data";
import "./terminal.css";

export const metadata = pageMetadata({
  title: "Markets",
  description:
    "Weekly cross-asset snapshot: global equity indices, government bond yields, commodities, forex and crypto, plus constituent-level sector heatmaps for 11 indices from the S&P 500 to the Hang Seng.",
  path: "/markets",
  keywords: [
    "global equity indices",
    "government bond yields",
    "commodity prices",
    "S&P 500 sector heatmap",
    "TSX",
    "NIFTY 50",
    "forex rates",
  ],
});

const searchItems: MarketSearchItem[] = [
  ...EQUITY_INDICES.map(({ name, symbol, region }) => ({ name, detail: `${symbol} · ${region === "USA" ? "United States" : region === "UK" ? "United Kingdom" : region} · Index`, href: `#${marketRowId("indices", symbol)}` })),
  ...ETFS.map(({ name, symbol, ticker, listing }) => ({ name: ticker, detail: `${name} · ${listing} · ETF`, href: `#${marketRowId("etfs", symbol)}` })),
  ...BOND_YIELDS.map(({ country, maturity }) => ({ name: `${country} ${maturity}`, detail: "Sovereign yield · Fixed income", href: `#${marketRowId("rates", country)}` })),
  ...COMMODITIES.map(({ name, symbol }) => ({ name, detail: `${symbol} · Commodity futures`, href: `#${marketRowId("commodities", symbol)}` })),
  { name: "OPEC Reference Basket", detail: "Commodity · Daily assessment", href: `#${marketRowId("commodities", "opec-basket")}` },
  ...FOREX_RATES.map(({ name, symbol, pair }) => ({ name, detail: `${usdQuotedPair(pair)} · Currencies`, href: `#${marketRowId("currencies", symbol)}` })),
  ...CRYPTO.map(({ name, symbol }) => ({ name, detail: `${symbol} · Cryptocurrency`, href: `#${marketRowId("crypto", symbol)}` })),
];

const panels = [
  { id: "indices", label: "Global indices", Panel: EquityMarketsTable },
  { id: "sectors", label: "Sector heatmaps", Panel: MarketHeatmap },
  { id: "volatility", label: "Market volatility", Panel: MarketVolatility },
  { id: "etfs", label: "ETFs", Panel: ETFTable },
  { id: "rates", label: "Fixed income", Panel: BondsTable },
  { id: "commodities", label: "Commodities", Panel: CommoditiesTable },
  { id: "currencies", label: "Currencies", Panel: ForexTable },
  { id: "crypto", label: "Cryptocurrency", Panel: CryptoTable },
];

export default function MarketsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Markets", path: "/markets" }]} />
      <MarketTerminal
        snapshot={DATA_UPDATED_AT}
        snapshotIso={new Date(`${DATA_UPDATED_AT} UTC`).toISOString().slice(0, 10)}
        searchItems={searchItems}
        ticker={<MarketTicker label="1D close" scrollable />}
      >
        <MarketOverview />
        <div className="market-detail-sections">
          {panels.map(({ id, label, Panel }) => (
            <section key={id} id={id} aria-label={label} tabIndex={-1}>
              <Panel />
            </section>
          ))}
        </div>
        <MarketSources />
      </MarketTerminal>
    </>
  );
}
