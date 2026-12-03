export type MarketSearchItem = {
  name: string;
  detail: string;
  href: string;
};

export function marketRowId(section: string, key: string) {
  return `market-${section}-${key.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function marketDate(iso: string) {
  return dateLabel.format(new Date(`${iso}T00:00:00Z`));
}

export function changeTone(change: number | null | undefined) {
  if (change == null || change === 0) return "neutral";
  return change > 0 ? "up" : "down";
}
