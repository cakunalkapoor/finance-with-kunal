"use client";

import { useEffect, useMemo, useRef } from "react";
import ReactEChartsCore from "echarts-for-react/lib/core";
import * as echarts from "echarts/core";
import { TreemapChart, type TreemapSeriesOption } from "echarts/charts";
import { TooltipComponent, type TooltipComponentOption } from "echarts/components";
import { SVGRenderer } from "echarts/renderers";
import type { HeatmapIndex } from "@/types";
import { escapeHtml } from "@/lib/html";
import { yahooQuoteUrl } from "@/lib/external-links";
import { getCompanyName } from "@/lib/ticker-names";
import { formatChange } from "@/lib/utils";
import { DATA_UPDATED_AT } from "@/lib/site-data";
import { changeTone, marketDate } from "./terminal-data";
import { heatmapReturnChart } from "./heatmap-return-chart";

echarts.use([TreemapChart, TooltipComponent, SVGRenderer]);

type Tile = {
  name: string;
  value: number;
  change: number | null;
  yahoo?: string;
  asOf?: string;
  ticker?: string;
  sector?: string;
  children?: Tile[];
};

function fill(change: number | null) {
  if (change == null) return "#344254";
  if (change === 0) return "#455468";
  const strength = Math.min(1, Math.abs(change) / 5);
  return change > 0
    ? `rgb(${24 - Math.round(12 * strength)}, ${62 + Math.round(47 * strength)}, ${51 + Math.round(23 * strength)})`
    : `rgb(${72 + Math.round(62 * strength)}, ${38 + Math.round(5 * strength)}, ${49 + Math.round(6 * strength)})`;
}

function node(tile: Tile): NonNullable<TreemapSeriesOption["data"]>[number] {
  return {
    ...tile,
    label: { formatter: `{b}\n${tile.change == null ? "N/A" : formatChange(tile.change)}` },
    itemStyle: { color: fill(tile.change) },
    children: tile.children?.map(node),
  };
}

function tileTooltip(tile: Tile, index: HeatmapIndex) {
  const company = tile.ticker ? getCompanyName(tile.yahoo ?? tile.ticker, tile.ticker) : null;
  const title = company ? `${tile.ticker} · ${company}` : tile.name;
  const context = tile.sector ? `${index.name} · ${tile.sector}` : index.name;
  const quoteDate = tile.asOf ? ` · Quote ${escapeHtml(marketDate(tile.asOf))}` : "";
  const move = tile.change == null ? "Unavailable" : formatChange(tile.change);
  const history = heatmapReturnChart({
    indexId: index.id,
    group: tile.ticker ? "stocks" : "sectors",
    key: tile.ticker ? tile.yahoo ?? "" : tile.name,
  });
  const children = tile.children ?? [];
  const counts = { up: 0, neutral: 0, down: 0, missing: 0 };
  for (const { change } of children) {
    counts[change == null ? "missing" : changeTone(change)]++;
  }
  const breadth = children.length ? `
    <div class="market-tile-breadth" aria-hidden="true">
      ${Object.entries(counts).filter(([, count]) => count > 0).map(([tone, count]) =>
        `<span class="market-${tone}" style="flex-grow:${count}"></span>`).join("")}
    </div>
    <p class="market-tile-breadth-label"><span class="market-up">${counts.up} up</span> · ${counts.neutral} flat · <span class="market-down">${counts.down} down</span>${counts.missing ? ` · ${counts.missing} unavailable` : ""}</p>` : "";

  return `<div class="market-tile-preview">
    <strong>${escapeHtml(title)}</strong>
    <p class="market-tile-context">${escapeHtml(context)}</p>
    <dl><div><dt>1W return</dt><dd class="market-${changeTone(tile.change)}">${move}</dd></div>
    <div><dt>Index weight</dt><dd>${tile.value.toFixed(2)}%</dd></div></dl>
    ${history}
    ${breadth}
    <p class="market-tile-context">Yahoo Finance · Snapshot ${escapeHtml(DATA_UPDATED_AT)}${quoteDate}</p>
  </div>`;
}

export default function MarketHeatmapChart({ index }: { index: HeatmapIndex }) {
  const chart = useRef<ReactEChartsCore>(null);
  useEffect(() => {
    function dismissTooltip(event: KeyboardEvent) {
      if (event.key === "Escape") chart.current?.getEchartsInstance()?.dispatchAction({ type: "hideTip" });
    }
    window.addEventListener("keydown", dismissTooltip);
    return () => window.removeEventListener("keydown", dismissTooltip);
  }, []);

  const option = useMemo<echarts.ComposeOption<TreemapSeriesOption | TooltipComponentOption>>(() => ({
    animation: false,
    tooltip: {
      trigger: "item",
      confine: true,
      enterable: true,
      hideDelay: 250,
      className: "market-heatmap-tooltip",
      backgroundColor: "transparent",
      borderWidth: 0,
      padding: 0,
      formatter: (params) => {
        if (Array.isArray(params)) return "";
        const tile = params.data as Tile | undefined;
        return tile ? tileTooltip(tile, index) : "";
      },
    },
    series: [{
      type: "treemap",
      animation: false,
      animationDuration: 0,
      animationDurationUpdate: 0,
      data: index.sectors.map((sector) => node({
        ...sector,
        children: sector.children?.map((stock) => ({ ...stock, name: stock.ticker, sector: sector.name })),
      })),
      left: 0, top: 0, width: "100%", height: "100%",
      roam: false, nodeClick: false, breadcrumb: { show: false },
      label: { show: true, fontSize: 11, fontWeight: 700, color: "#ffffff", lineHeight: 15, overflow: "truncate" },
      upperLabel: { show: true, height: 23, fontSize: 11, fontWeight: 700, color: "#ffffff", backgroundColor: "#20281a", padding: [3, 6], overflow: "truncate" },
      visibleMin: 350,
      levels: [
        { itemStyle: { borderColor: "#10140e", borderWidth: 1, gapWidth: 3 } },
        { itemStyle: { borderColor: "#2b3126", borderWidth: 1, gapWidth: 1 } },
      ],
    }],
  }), [index]);

  return (
    <div className="h-full" aria-hidden="true">
      <ReactEChartsCore
        ref={chart} echarts={echarts} option={option} opts={{ renderer: "svg" }} style={{ height: "100%" }} notMerge
        onEvents={{
          click: ({ data }: { data?: Tile }) => {
            if (!data?.ticker) return;
            const url = yahooQuoteUrl(index.id, data.ticker, data.yahoo);
            if (url) window.open(url, "_blank", "noopener,noreferrer");
          },
        }}
      />
    </div>
  );
}
