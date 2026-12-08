import history from "@/lib/heatmap-return-history.json";
import { DATA_UPDATED_AT } from "@/lib/site-data";
import { escapeHtml } from "@/lib/html";
import { formatChange } from "@/lib/utils";
import { changeTone, marketDate } from "./terminal-data";

export type HeatmapReturnTarget = {
  indexId: string;
  group: "sectors" | "stocks";
  key: string;
};

type IndexReturns = Record<HeatmapReturnTarget["group"], Partial<Record<string, number | null>>>;
const snapshots: ReadonlyArray<{ date: string; indices: Record<string, IndexReturns> }> = history;
const publishedThrough = new Date(`${DATA_UPDATED_AT} UTC`).toISOString().slice(0, 10);
const shortDate = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
const axisNumber = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

export function heatmapReturnChart({ indexId, group, key }: HeatmapReturnTarget): string {
  const points = snapshots.filter(({ date }) => date <= publishedThrough).map(({ date, indices }) => {
    const value = indices[indexId]?.[group][key];
    return {
      date,
      time: Date.parse(`${date}T00:00:00Z`),
      value: typeof value === "number" && Number.isFinite(value) ? value : null,
    };
  });
  const observations = points.flatMap(({ value }) => value === null ? [] : [value]);
  if (observations.length < 2) {
    return '<p class="market-tile-history-empty">Fewer than two saved returns for this tile.</p>';
  }

  const first = points[0];
  const last = points[points.length - 1];
  const high = Math.max(0, ...observations);
  const low = Math.min(0, ...observations);
  const padding = (high - low || 1) * 0.12;
  const x = (time: number) => 7 + (time - first.time) / (last.time - first.time) * 201;
  const y = (value: number) => 8 + (high + padding - value) / (high - low + 2 * padding) * 60;
  const zero = y(0);

  const ticks = [high, low].filter((value) => Math.abs(y(value) - zero) >= 12);
  const grid = [...ticks, 0].map((value) => {
    const position = y(value).toFixed(2);
    const tone = value === 0 ? " market-tile-history-zero" : "";
    return `<path class="market-tile-history-guide${tone}" d="M4 ${position}H211" />
      <text x="253" y="${position}" text-anchor="end" dominant-baseline="middle">${axisNumber.format(value)}%</text>`;
  }).join("");

  const series = points.map(({ time, value }, i) => {
    if (value === null) return "";
    const command = i > 0 && points[i - 1].value !== null ? "L" : "M";
    return `${command}${x(time).toFixed(2)} ${y(value).toFixed(2)}`;
  }).join(" ");
  const markers = points.map(({ date, time, value }) => {
    if (value === null) return "";
    return `<circle class="market-tile-history-point market-${changeTone(value)}"
      cx="${x(time).toFixed(2)}" cy="${y(value).toFixed(2)}" r="3.25">
      <title>${escapeHtml(marketDate(date))} · ${formatChange(value)}</title></circle>`;
  }).join("");
  const description = points.map(({ date, value }) =>
    `${marketDate(date)} ${value === null ? "unavailable" : formatChange(value)}`,
  ).join(". ");

  return `<figure class="market-tile-history">
    <figcaption>1W return by snapshot</figcaption>
    <svg viewBox="0 0 253 82" role="img" aria-label="${escapeHtml(description)}">
      ${grid}<path class="market-tile-history-line" d="${series}" />${markers}
      <text x="4" y="80">${shortDate.format(first.time)}</text>
      <text x="211" y="80" text-anchor="end">${shortDate.format(last.time)}</text>
    </svg>
  </figure>`;
}
