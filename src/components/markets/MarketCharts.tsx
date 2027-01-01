"use client";

import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";
import { CHART_VIEWS, labelsFor, seriesFor, sliceLength, type ChartView } from "@/lib/chart-window";
import { formatChange, formatNumber } from "@/lib/utils";
import type { IndexQuote } from "@/types";
import { changeTone, marketDate, marketRowId } from "./terminal-data";

function movePoint(event: KeyboardEvent, point: number, last: number) {
  const moves: Record<string, number> = {
    ArrowLeft: point - 1, ArrowDown: point - 1, ArrowRight: point + 1, ArrowUp: point + 1,
    Home: 0, End: last, PageDown: point - 5, PageUp: point + 5,
  };
  if (!(event.key in moves)) return point;
  event.preventDefault();
  return Math.max(0, Math.min(last, moves[event.key]));
}

function pathFor(values: (number | null)[], x: (i: number) => number, y: (n: number) => number) {
  return values.map((value, i) => value === null ? "" :
    `${i === 0 || values[i - 1] === null ? "M" : "L"}${x(i).toFixed(2)} ${y(value).toFixed(2)}`,
  ).join(" ");
}

export function MarketTrend({
  values, labels, ariaLabel, format = (n) => n.toFixed(2), positiveIsUp = true, expanded = false,
}: {
  values: (number | null)[];
  labels: string[];
  ariaLabel: string;
  format?: (n: number) => string;
  positiveIsUp?: boolean;
  expanded?: boolean;
}) {
  const [reading, setReading] = useState<number | null>(null);
  const fillId = useId();
  const clean = values.filter((value): value is number => value != null && Number.isFinite(value));
  if (clean.length < 2) return <span className="market-trend-empty">Insufficient history</span>;
  const last = values.length - 1;
  const min = Math.min(...clean);
  const spread = Math.max(...clean) - min || 1;
  const width = expanded ? 320 : 160;
  const height = expanded ? 90 : 34;
  const x = (i: number) => i / last * (width - 4) + 2;
  const y = (value: number) => height - 4 - (value - min) / spread * (height - 8);
  const index = Math.min(reading ?? last, last);
  const value = values[index];
  const label = labels[index];
  const tone = changeTone((clean.at(-1)! - clean[0]) * (positiveIsUp ? 1 : -1));
  const readout = `${label ?? "Observation"} · ${value == null ? "Unavailable" : format(value)}`;
  const path = pathFor(values, x, y);
  return (
    <div className={expanded ? "market-trend market-trend-expanded" : "market-trend"}>
      <div
        className="market-trend-plot" role="slider" tabIndex={0}
        aria-label={ariaLabel} aria-valuemin={1} aria-valuemax={last + 1} aria-valuenow={index + 1} aria-valuetext={readout}
        onKeyDown={(event) => setReading(movePoint(event, index, last))}
        onPointerMove={(event) => {
          const bounds = event.currentTarget.getBoundingClientRect();
          setReading(Math.max(0, Math.min(last, Math.round((event.clientX - bounds.left) / bounds.width * last))));
        }}
        onPointerLeave={() => setReading(null)} onBlur={() => setReading(null)}
      >
        <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-hidden="true">
          {expanded && clean.length === values.length && <>
            <defs><linearGradient id={fillId} className={`market-${tone}`} x2="0" y2="1">
              <stop stopColor="currentColor" stopOpacity=".19" />
              <stop offset="100%" stopColor="currentColor" stopOpacity=".015" />
            </linearGradient></defs>
            {[.25, .5, .75].map((fraction) => <path key={fraction} className="market-chart-gridline" d={`M0 ${height * fraction}H${width}`} />)}
            <path d={`${path}L${x(last)} ${height}L${x(0)} ${height}Z`} fill={`url(#${fillId})`} />
          </>}
          <path className={`market-${tone}`} d={path} fill="none" stroke="currentColor" strokeWidth={expanded ? 2 : 1.5} />
          {reading != null && value != null && <circle cx={x(index)} cy={y(value)} r={2.5} fill="currentColor" />}
        </svg>
        {reading != null && <span className="market-trend-tooltip" aria-hidden="true">{readout}</span>}
      </div>
      <div className="market-trend-labels" aria-hidden="true"><span>{labels[0]}</span><span>{labels.at(-1)}</span></div>
    </div>
  );
}

type Benchmark = Pick<IndexQuote, "symbol" | "name" | "sparkline" | "daily" | "dailyDates"> & { label: string };

function comparison(benchmarks: Benchmark[], range: ChartView) {
  const series = benchmarks.map((index) => seriesFor(range, index.sparkline, index.daily, index.dailyDates));
  if (!series.length) return { labels: [], x: [], series: [] };
  if (range === "1W") {
    const dates = (benchmarks[0].dailyDates ?? []).filter((date) =>
      benchmarks.every((index) => index.dailyDates?.includes(date)),
    );
    const times = dates.map((date) => Date.parse(`${date}T00:00:00Z`));
    return {
      labels: labelsFor(range, dates.length, dates),
      x: times.map((time) => (time - times[0]) / (times.at(-1)! - times[0] || 1)),
      series: series.map((values, index) => dates.map((date) => values[benchmarks[index].dailyDates!.indexOf(date)])),
    };
  }

  const length = Math.min(...series.map((values) => values.length));
  return {
    labels: labelsFor(range, length, benchmarks[0].dailyDates),
    x: Array.from({ length }, (_, i) => i / Math.max(1, length - 1)),
    series: series.map((values) => values.slice(values.length - length)),
  };
}

const patterns = ["", "7 4", "2 4", "10 4 2 4"];

export function BenchmarkChart({ benchmarks }: { benchmarks: Benchmark[] }) {
  const [preferredRange, setRange] = useState<ChartView>("3M");
  const [hidden, setHidden] = useState<string[]>([]);
  const [reading, setReading] = useState<number | null>(null);
  const fillId = useId();
  const visible = benchmarks.filter(({ symbol }) => !hidden.includes(symbol));
  const ranges = CHART_VIEWS.filter((range) => range === "1W"
    ? comparison(benchmarks, range).labels.length >= 2
    : Math.min(...benchmarks.map(({ sparkline }) => sparkline.length)) >= sliceLength(range, 1000));
  const range = ranges.includes(preferredRange) ? preferredRange : ranges[0];
  const data = range ? comparison(benchmarks, range) : { labels: [], x: [], series: [] };
  const last = data.x.length - 1;
  const point = Math.min(reading ?? last, last);
  const curves = benchmarks.flatMap((benchmark, i) => {
    const values = data.series[i];
    if (hidden.includes(benchmark.symbol) || !values?.[0] || values.some((value) => !Number.isFinite(value))) return [];
    return [{ ...benchmark, i, values: values.map((value) => 100 * (value / values[0] - 1)) }];
  });
  const observations = curves.flatMap(({ values }) => values);
  const rawMin = Math.min(0, ...observations);
  const rawMax = Math.max(0, ...observations);
  const span = rawMax - rawMin;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(span / 4, 0.1)));
  const step = ([1, 2, 5, 10].find((v) => v * magnitude >= span / 4) ?? 10) * magnitude;
  const low = Math.floor(rawMin / step) * step;
  const high = Math.max(low + step, Math.ceil(rawMax / step) * step);
  const ticks = Array.from({ length: Math.round((high - low) / step) + 1 }, (_, i) => high - i * step);
  const x = (i: number) => data.x[i] * 590 + 5;
  const y = (n: number) => 8 + (high - n) / (high - low) * 184;
  const candidateLabels = [...new Set([0, Math.round(last / 3), Math.round(last * 2 / 3), last])];
  const labelPositions = candidateLabels.filter((i, position) =>
    i === 0 || (data.labels[i] !== data.labels[candidateLabels[position - 1]] &&
      (i === last || data.labels[i] !== data.labels[last])),
  );
  const chartReadout = `${data.labels[point]}. ${curves.map(({ label, values }) => `${label} ${formatChange(values[point])}`).join(", ")}`;

  function selectPoint(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const fraction = ((event.clientX - rect.left) / rect.width * 600 - 5) / 590;
    setReading(data.x.reduce((closest, position, index) =>
      Math.abs(position - fraction) < Math.abs(data.x[closest] - fraction) ? index : closest, 0));
  }

  return (
    <section className="market-panel market-comparison" aria-labelledby="benchmark-heading">
      <div className="market-panel-head">
        <div><h2 id="benchmark-heading">Benchmark performance</h2><p>Price return from the first shared observation</p></div>
        <div className="market-periods" role="group" aria-label="Benchmark time range">
          {ranges.map((period) => <button type="button" key={period} aria-pressed={range === period} onClick={() => { setRange(period); setReading(null); }}>{period}</button>)}
        </div>
      </div>
      {last < 1 || curves.length === 0 ? <p className="market-empty">Insufficient comparable history.</p> : (
        <>
          <div className="market-chart-legend" aria-label="Benchmarks">
            {benchmarks.map(({ symbol, label }, i) => {
              const enabled = !hidden.includes(symbol);
              const curve = curves.find(({ i: index }) => index === i);
              return (
                <button type="button" key={symbol} className={`market-curve-${i}`} aria-pressed={enabled} aria-disabled={enabled && visible.length === 1} onClick={() => {
                  if (enabled && visible.length === 1) return;
                  setHidden(enabled ? [...hidden, symbol] : hidden.filter((id) => id !== symbol));
                }}>
                  <svg viewBox="0 0 18 8" width="18" height="8" aria-hidden="true"><path d="M0 4H18" stroke="currentColor" strokeWidth="2" strokeDasharray={patterns[i]} /></svg>
                  <span>{label}</span>{curve && <strong aria-live="off">{formatChange(curve.values[point])}</strong>}
                </button>
              );
            })}
          </div>
          <div className="market-chart-frame">
            <div className="market-chart-axis" aria-hidden="true">
              {ticks.map((tick, i) => <span key={i} style={{ top: `${y(tick) / 2}%` }}>{formatNumber(tick, step < 1 ? 1 : 0)}%</span>)}
            </div>
            <div
              className="market-chart-plot"
              role="slider" tabIndex={0} aria-label="Explore benchmark comparison" aria-valuemin={1} aria-valuemax={last + 1}
              aria-valuenow={point + 1} aria-valuetext={chartReadout}
              onKeyDown={(event) => setReading(movePoint(event, point, last))}
              onPointerMove={selectPoint} onPointerDown={selectPoint}
              onPointerLeave={(event) => { if (event.pointerType === "mouse") setReading(null); }}
              onBlur={() => setReading(null)}
            >
              <svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true">
                <defs><linearGradient id={fillId} className={`market-curve-${curves[0].i}`} x2="0" y2="1">
                  <stop offset="0%" stopColor="currentColor" stopOpacity=".18" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity=".015" />
                </linearGradient></defs>
                {ticks.map((tick, i) => <path key={i} d={`M0 ${y(tick)}H600`} className={tick === 0 ? "market-chart-zero" : "market-chart-gridline"} />)}
                {labelPositions.map((i) => <path key={i} d={`M${x(i)} 8V192`} className="market-chart-gridline market-chart-grid-vertical" />)}
                <path className={`market-curve-${curves[0].i}`} d={`${pathFor(curves[0].values, x, y)}L${x(last)} ${y(low)}L${x(0)} ${y(low)}Z`} fill={`url(#${fillId})`} />
                {curves.map(({ i, values }) => <path key={i} className={`market-curve-line market-curve-${i}`} d={pathFor(values, x, y)} strokeDasharray={patterns[i]} />)}
                <path className="market-chart-crosshair" d={`M${x(point)} 8V192`} />
                {curves.map(({ i, values }) => <g key={i} className={`market-curve-${i}`} transform={`translate(${x(point)} ${y(values[point])})`}><circle r="2.8" fill="currentColor" /></g>)}
              </svg>
              {reading !== null && <span className="market-chart-tooltip" style={{ left: `${Math.min(86, Math.max(14, data.x[point] * 100))}%` }} aria-hidden="true">{data.labels[point]}</span>}
            </div>
            <div className="market-chart-dates" aria-hidden="true">{labelPositions.map((i) => <span key={i} style={{ left: `${data.x[i] * 100}%` }} data-edge={i === 0 ? "start" : i === last ? "end" : undefined}>{data.labels[i]}</span>)}</div>
          </div>
          <p className="market-chart-note">{range === "1W" ? "Shared trading dates" : "Weekly closes · approximate month labels"} · Yahoo Finance</p>
        </>
      )}
    </section>
  );
}

export function BenchmarkCard({ index, label }: { index: IndexQuote; label: string }) {
  const values = seriesFor("3M", index.sparkline, index.daily);
  const low = Math.min(...values);
  const spread = Math.max(...values) - low || 1;
  const x = (i: number) => i * 156 / (values.length - 1) + 2;
  const y = (value: number) => 27 - (value - low) / spread * 24;
  const tone = changeTone(values.at(-1)! - values[0]);
  const fillId = useId();
  const asOf = index.dailyDates?.at(-1) ?? index.range52wAsOf;
  const path = values.length >= 2 ? pathFor(values, x, y) : "";
  return (
    <a className="market-benchmark-card" href={`#${marketRowId("indices", index.symbol)}`}>
      <div className="market-benchmark-label"><span>{index.flag} {label}</span><small title={asOf ? marketDate(asOf) : undefined}>{index.symbol.replace(/^\^/, "")}</small></div>
      <strong>{formatNumber(index.value, index.value > 10000 ? 0 : 2)}</strong>
      <div className="market-benchmark-meta"><span className={`market-${changeTone(index.dailyChange)}`}>{formatChange(index.dailyChange)} <small>1D</small></span>{path && <small>3M trend</small>}</div>
      {path && <svg className={`market-${tone}`} viewBox="0 0 160 30" preserveAspectRatio="none" role="img" aria-label={`3-month trend: ${tone === "up" ? "rising" : tone === "down" ? "falling" : "flat"}`}>
        <defs><linearGradient id={fillId} x2="0" y2="1"><stop stopColor="currentColor" stopOpacity=".19" /><stop offset="100%" stopColor="currentColor" stopOpacity=".01" /></linearGradient></defs>
        <path d={`${path}L158 30L2 30Z`} fill={`url(#${fillId})`} />
        <path d={path} stroke="currentColor" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>}
    </a>
  );
}
