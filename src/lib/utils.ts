import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Mono font stack for tickers, numbers, and labels — single source for the
 *  repeated inline `fontFamily`. Uses the self-hosted next/font variable. */
export const FONT_MONO = "var(--font-space-mono), monospace";

/** Deploy base path (e.g. "/finance-with-kunal" on GitHub Pages, "" in dev).
 *  Mirrors next.config's basePath. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix a root-absolute public asset path with the deploy base path.
 *  Needed for raw <img>/url() refs — Next only auto-prefixes Link & next/image,
 *  not plain `src="/foo.jpg"`, which would 404 under a project subpath. */
export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}

export function formatNumber(value: number, decimals = 2): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function formatCommodityPrice(value: number, unit: string, decimals = 2): string {
  const number = formatNumber(value, decimals);
  return unit === "US¢/bu" ? `${number}¢` : `$${number}`;
}

/** Preserve published precision, including one decimal place for PMI diffusion indices. */
export function formatEconomicValue(
  value: number,
  category?: string,
  unit?: string
): string {
  if (category === "pmi" || unit === "Index") return value.toFixed(1);
  if (unit === "K") return formatNumber(value, 0);
  return value.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function formatLargeNumber(value: number): string {
  if (Math.abs(value) >= 1_000_000_000_000) {
    return `${(value / 1_000_000_000_000).toFixed(2)}T`;
  }
  if (Math.abs(value) >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(2)}B`;
  }
  if (Math.abs(value) >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(2)}M`;
  }
  return formatNumber(value);
}

export function formatChange(value: number, showSign = true): string {
  const sign = value >= 0 ? "+" : "";
  return `${showSign ? sign : ""}${value.toFixed(2)}%`;
}

export function getChangeColor(value: number, isPositiveGood = true): string {
  if (value === 0) return "text-neutral";
  const positive = isPositiveGood ? value > 0 : value < 0;
  return positive ? "text-up" : "text-down";
}

export function getChangeBg(value: number, isPositiveGood = true): string {
  if (value === 0) return "";
  const positive = isPositiveGood ? value > 0 : value < 0;
  return positive ? "bg-up" : "bg-down";
}

export function getArrow(value: number): string {
  if (value > 0.2) return "▲";
  if (value < -0.2) return "▼";
  return "◆";
}
