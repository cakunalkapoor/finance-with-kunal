"use client";

// Client component because it hands AssetTable a price formatter, and a
// function cannot cross the server/client boundary.
import { FOREX_RATES } from "@/lib/site-data";
import { FOREX_QUOTE_URL } from "@/lib/external-links";
import { formatForexRate, quoteInUsd } from "@/lib/forex-quotes";
import AssetTable, { type AssetRow } from "@/components/markets/AssetTable";

const rows: AssetRow[] = [...FOREX_RATES]
  .sort((a, b) => a.name.localeCompare(b.name, "en"))
  .map(quoteInUsd)
  .map((fx) => ({
    key: fx.symbol,
    icon: fx.icon,
    name: fx.name,
    sub: fx.pair,
    value: fx.value,
    range52w: fx,
    price: formatForexRate(fx.value, fx.pair),
    dailyChange: fx.dailyChange,
    weekChange: fx.weekChange,
    monthChange: fx.monthChange,
    ytdChange: fx.ytdChange,
    sparkline: fx.sparkline,
    daily: fx.daily,
    dailyDates: fx.dailyDates,
    href: FOREX_QUOTE_URL[fx.symbol],
    hrefTitle: `${fx.pair} quote`,
  }));

export default function ForexTable() {
  return (
    <AssetTable
      section="currencies"
      title="Currencies"
      subtitle="Exchange rates show US dollars per unit of each currency. DXY tracks the US dollar against a basket of currencies."
      rows={rows}
      formatTooltip={(value, row) => formatForexRate(value, row.sub)}
    />
  );
}
