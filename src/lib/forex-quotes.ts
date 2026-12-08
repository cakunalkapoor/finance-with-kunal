import type { ForexRate } from "@/types";

export function usdQuotedPair(pair: string): string {
  return pair.startsWith("USD/") ? `${pair.slice(4)}/USD` : pair;
}

function reciprocal(rate: number): number {
  return 1 / rate;
}

function reciprocalReturn(change: number): number {
  // Inverting the quote divides by the original return factor.
  return change === 0 ? 0 : -change / (1 + change / 100);
}

/** Convert the display quote while retaining its provider symbol and dates. */
export function quoteInUsd(rate: ForexRate): ForexRate {
  const pair = usdQuotedPair(rate.pair);
  if (pair === rate.pair) return rate;

  return {
    ...rate,
    pair,
    value: reciprocal(rate.value),
    low52w: rate.high52w == null ? rate.high52w : reciprocal(rate.high52w),
    high52w: rate.low52w == null ? rate.low52w : reciprocal(rate.low52w),
    dailyChange: reciprocalReturn(rate.dailyChange),
    weekChange: reciprocalReturn(rate.weekChange),
    monthChange: reciprocalReturn(rate.monthChange),
    ytdChange: reciprocalReturn(rate.ytdChange),
    sparkline: rate.sparkline.map(reciprocal),
    daily: rate.daily?.map(reciprocal),
  };
}

export function formatForexRate(value: number, pair: string): string {
  if (pair === "DXY") return value.toFixed(2);
  if (pair === "INR/USD" || pair === "JPY/USD") return value.toFixed(6);
  return value.toFixed(4);
}
