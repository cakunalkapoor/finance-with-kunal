import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

const source = readFileSync(new URL("../src/lib/chart-window.ts", import.meta.url), "utf8")
  .replace('import { DATA_UPDATED_AT } from "@/lib/site-data";', 'const DATA_UPDATED_AT = "Jan 1, 2027";');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
}).outputText;
const { seriesFor, labelsFor, windowLabel } = await import("data:text/javascript;base64," + Buffer.from(compiled).toString("base64"));
const weekly = Array.from({ length: 156 }, (_, i) => i);

test("December quotes retain a full YTD chart after the site rolls into January", () => {
  const dates = ["2026-12-24", "2026-12-31"];
  const values = seriesFor("YTD", weekly, [154, 155], dates);
  assert.equal(values.length, 53);
  assert.equal(windowLabel("YTD", weekly.length, ["2026-12-23", "2026-12-30"]), "Jan – Dec 2026");
  assert.equal(labelsFor("YTD", values.length, dates).at(-1), "Dec 2026");
  assert.equal(windowLabel("YTD", weekly.length, dates), "Jan – Dec 2026");
});

test("January YTD starts at the last prior-year close and preserves the full weekly window", () => {
  const dates = ["2026-12-24", "2026-12-30", "2026-12-31", "2027-01-01"];
  const daily = [96, 98, 100, 101];
  assert.deepEqual(seriesFor("YTD", weekly, daily, dates), [100, 101]);
  assert.deepEqual(labelsFor("YTD", 2, dates), ["Dec 31", "Jan 1"]);
  assert.equal(windowLabel("YTD", weekly.length, dates), "Dec 31 – Jan 1, 2027");
  assert.deepEqual(seriesFor("1W", weekly, daily, dates), daily);
  assert.equal(seriesFor("3M", weekly, daily, dates).length, 13);
});
