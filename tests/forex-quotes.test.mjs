import test from "node:test";
import assert from "node:assert/strict";
import { quoteInUsd, formatForexRate } from "../src/lib/forex-quotes.ts";
import { rangePosition } from "../src/lib/range-position.ts";

const usdCad = {
  symbol: "USDCAD=X",
  pair: "USD/CAD",
  value: 1.4273,
  high52w: 1.4365,
  low52w: 1.3492,
  dailyChange: 0.29,
  weekChange: 0.20,
  monthChange: 1.92,
  ytdChange: 4.22,
  sparkline: [1.3923, 1.4245, 1.4273],
  daily: [1.4245, 1.4232, 1.4273],
  dailyDates: ["2026-11-27", "2026-12-03", "2026-12-04"],
  range52wAsOf: "2026-12-04",
  range52wSource: "Yahoo Finance · daily closes",
};

test("USD-base quotes move the marker toward the low when the local currency is weak", () => {
  const cad = quoteInUsd(usdCad);
  assert.equal(cad.pair, "CAD/USD");
  assert.equal(cad.value, 1 / usdCad.value);
  assert.equal(cad.low52w, 1 / usdCad.high52w);
  assert.equal(cad.high52w, 1 / usdCad.low52w);
  assert.ok(Math.abs(rangePosition(cad.value, cad.low52w, cad.high52w) - 9.96) < 0.01);
  assert.deepEqual(cad.daily, usdCad.daily.map((rate) => 1 / rate));
  assert.deepEqual(cad.sparkline, usdCad.sparkline.map((rate) => 1 / rate));
  assert.equal(cad.dailyDates, usdCad.dailyDates);
  assert.equal(cad.range52wAsOf, usdCad.range52wAsOf);
  assert.equal(cad.range52wSource, usdCad.range52wSource);
  assert.equal(cad.symbol, usdCad.symbol);
});

test("returns use the reciprocal of the original return factor", () => {
  const cad = quoteInUsd({ ...usdCad, dailyChange: 0, weekChange: -20, monthChange: 25 });
  assert.equal(cad.dailyChange, 0);
  assert.equal(cad.weekChange, 25);
  assert.equal(cad.monthChange, -20);
  assert.equal(cad.ytdChange.toFixed(2), "-4.05");
});

test("direct pairs and DXY retain their quotes, and unavailable history stays unavailable", () => {
  for (const pair of ["EUR/USD", "GBP/USD", "DXY"]) {
    const rate = { ...usdCad, pair };
    assert.equal(quoteInUsd(rate), rate);
  }
  const cad = quoteInUsd({ ...usdCad, high52w: null, low52w: undefined, daily: undefined });
  assert.equal(cad.low52w, null);
  assert.equal(cad.high52w, undefined);
  assert.equal(cad.daily, undefined);
});

test("small exchange rates keep enough precision to resolve chart observations", () => {
  assert.equal(formatForexRate(1 / 160.93, "JPY/USD"), "0.006214");
  assert.equal(formatForexRate(1 / 160.58, "JPY/USD"), "0.006227");
  assert.equal(formatForexRate(1 / 92.25, "INR/USD"), "0.010840");
  assert.equal(formatForexRate(1 / 1.4273, "CAD/USD"), "0.7006");
  assert.equal(formatForexRate(104.9, "DXY"), "104.90");
});
