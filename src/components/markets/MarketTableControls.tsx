"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

type SortOption<T> = { label: string; compare: (a: T, b: T) => number };

export function useMarketRows<T>(
  rows: T[],
  section: string,
  searchable: (row: T) => string,
  options: readonly SortOption<T>[],
) {
  const [query, setQuery] = useState("");
  const [sorting, setSorting] = useState(0);
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = rows.filter((row) => terms.every((term) => searchable(row).toLowerCase().includes(term)));
  const sort = options[sorting]?.compare;
  if (sort) matches.sort(sort);

  useEffect(() => {
    let frame = 0;
    function revealRequestedRow() {
      const id = location.hash.slice(1);
      if (!id.startsWith(`market-${section}-`) || document.getElementById(id)) return;
      setQuery("");
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const row = document.getElementById(id);
        row?.focus({ preventScroll: true });
        row?.scrollIntoView({ block: "start" });
      });
    }
    window.addEventListener("hashchange", revealRequestedRow);
    return () => {
      window.removeEventListener("hashchange", revealRequestedRow);
      cancelAnimationFrame(frame);
    };
  }, [section]);

  return { matches, query, setQuery, sorting, setSorting, options };
}

export function MarketTableControls({
  name, query, setQuery, sorting, setSorting, options, matches,
}: {
  name: string;
  query: string;
  setQuery: (query: string) => void;
  sorting: number;
  setSorting: (sort: number) => void;
  options: readonly { label: string }[];
  matches: unknown[];
}) {
  return (
    <div className="market-table-controls">
      <label className="market-table-filter">
        <Search size={15} aria-hidden="true" />
        <input aria-label={`Filter ${name}`} type="search" placeholder={`Filter ${name}`} value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <label className="market-select">
        <span className="sr-only">Sort {name}</span>
        <select value={sorting} onChange={(event) => setSorting(Number(event.target.value))}>
          <option value={0}>Sort: {options[0].label}</option>
          {options.slice(1).map(({ label }, i) => <option key={label} value={i + 1}>{label}</option>)}
        </select>
      </label>
      <span role="status" className="market-table-count">{matches.length} {matches.length === 1 ? "instrument" : "instruments"}</span>
    </div>
  );
}

export function QuoteDate({ asOf }: { asOf?: string }) {
  return asOf ? <time className="market-row-date" dateTime={asOf}>{asOf}</time> : null;
}
