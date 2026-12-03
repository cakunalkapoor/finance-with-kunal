import { heatmapReturnChart, type HeatmapReturnTarget } from "./heatmap-return-chart";

export default function HeatmapReturnPreview({ target }: { target: HeatmapReturnTarget }) {
  return <div dangerouslySetInnerHTML={{ __html: heatmapReturnChart(target) }} />;
}
