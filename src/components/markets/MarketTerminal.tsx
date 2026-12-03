"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Activity, ArrowDownUp, ArrowLeft, ArrowUpRight, BarChart3, Bitcoin, CandlestickChart,
  Droplets, Globe2, Grid2X2, LayoutDashboard, Menu, PanelLeft, Search, X,
} from "lucide-react";
import ThemeToggle from "@/components/layout/ThemeToggle";
import type { MarketSearchItem } from "./terminal-data";

const navigation = [
  { id: "overview", label: "Market overview", icon: LayoutDashboard },
  { id: "indices", label: "Global indices", icon: Globe2 },
  { id: "sectors", label: "Sector heatmaps", icon: Grid2X2 },
  { id: "volatility", label: "Market volatility", icon: Activity },
  { id: "etfs", label: "ETFs", icon: BarChart3 },
  { id: "rates", label: "Fixed income", icon: CandlestickChart },
  { id: "commodities", label: "Commodities", icon: Droplets },
  { id: "currencies", label: "Currencies", icon: ArrowDownUp },
  { id: "crypto", label: "Cryptocurrency", icon: Bitcoin },
];

const sidebarCutoff = "(min-width: 1120px)";
const mobileCutoff = "(max-width: 719px)";

function readPreference(key: string) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* Keep the current choice for this visit. */ }
}

export default function MarketTerminal({
  snapshot, snapshotIso, searchItems, ticker, children,
}: {
  snapshot: string;
  snapshotIso: string;
  searchItems: MarketSearchItem[];
  ticker: ReactNode;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const mobileNav = useRef<HTMLDialogElement>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState("overview");
  const [sidebar, setSidebar] = useState<string | null>(null);
  const [wide, setWide] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const desktop = matchMedia(sidebarCutoff);
    const mobile = matchMedia(mobileCutoff);
    const updateWidth = () => {
      setWide(desktop.matches);
      if (!mobile.matches) mobileNav.current?.close();
    };
    const initialize = requestAnimationFrame(() => {
      const savedSidebar = readPreference("markets-sidebar");
      if (savedSidebar === "open" || savedSidebar === "rail") {
        setSidebar(savedSidebar);
        root.current?.setAttribute("data-market-sidebar", savedSidebar);
      }
      updateWidth();
    });
    desktop.addEventListener("change", updateWidth);
    mobile.addEventListener("change", updateWidth);

    const sections = navigation.flatMap(({ id }) => {
      const node = document.getElementById(id);
      return node ? [node] : [];
    });
    const activeFromScroll = () => {
      const visible = sections.filter((node) => node.getBoundingClientRect().top <= 160);
      setActive(visible.at(-1)?.id ?? "overview");
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        activeFromScroll();
      });
    };
    const onShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        const dialog = searchDialog.current;
        if (dialog && !dialog.open && !mobileNav.current?.open) {
          dialog.showModal();
          searchField.current?.focus();
        }
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("keydown", onShortcut);
    return () => {
      desktop.removeEventListener("change", updateWidth);
      mobile.removeEventListener("change", updateWidth);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onShortcut);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(initialize);
    };
  }, []);

  const expanded = sidebar ? sidebar === "open" : wide;
  const sectionTitle = navigation.find((item) => item.id === active)?.label;
  const search = query.trim().toLowerCase();
  const sections = navigation.map(({ id, label }) => ({ name: label, detail: "Section", href: `#${id}` }));
  const results = search
    ? [...sections, ...searchItems].filter(({ name, detail }) =>
        search.split(/\s+/).every((term) => `${name} ${detail}`.toLowerCase().includes(term)),
      ).slice(0, 14)
    : sections;

  function toggleSidebar() {
    const next = expanded ? "rail" : "open";
    root.current?.setAttribute("data-market-sidebar", next);
    setSidebar(next);
    savePreference("markets-sidebar", next);
  }


  return (
    <div className="market-terminal" ref={root} suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: `(()=>{try{const root=document.currentScript.parentElement;const value=localStorage.getItem("markets-sidebar");if(value==="open"||value==="rail")root.setAttribute("data-market-sidebar",value)}catch{}})()` }} />
      <a className="market-skip" href="#overview">Skip to market overview</a>
      <div className="market-chrome">
        <header className="market-topbar">
          <div className="market-top-start">
            <button type="button" className="market-icon market-mobile-trigger" aria-label="Open market navigation" aria-haspopup="dialog" onClick={() => mobileNav.current?.showModal()}>
              <Menu size={19} aria-hidden="true" />
            </button>
            <button type="button" className="market-icon market-sidebar-trigger" aria-label={expanded ? "Collapse sidebar" : "Expand sidebar"} aria-expanded={expanded} aria-controls="market-sidebar" onClick={toggleSidebar}>
              <PanelLeft size={18} aria-hidden="true" />
            </button>
            <Link href="/" className="market-brand">
              <span className="market-brand-mark"><Activity size={18} aria-hidden="true" /></span>
              <span>Finance with Kunal</span>
            </Link>
            <span className="market-top-section">{sectionTitle}</span>
          </div>
          <div className="market-top-actions">
            <button type="button" className="market-search-trigger" aria-label="Search markets" aria-haspopup="dialog" onClick={() => { searchDialog.current?.showModal(); searchField.current?.focus(); }}>
              <Search size={16} aria-hidden="true" /><span>Search markets</span><kbd>Ctrl K</kbd>
            </button>
            <div className="market-update"><span>Last updated</span><time dateTime={snapshotIso}>{snapshot}</time></div>
            <ThemeToggle />
          </div>
        </header>
        <div className="market-ticker-window">{ticker}</div>
      </div>

      <div className="market-workspace">
        <aside className="market-sidebar" id="market-sidebar">
          <div className="market-sidebar-label">Markets</div>
          <MarketNavigation active={active} />
          <div className="market-sidebar-bottom">
            <Link href="/dashboard/" title="Economy dashboard"><ArrowUpRight size={16} aria-hidden="true" /><span>Economy dashboard</span></Link>
            <Link href="/" title="Main website"><ArrowLeft size={16} aria-hidden="true" /><span>Main website</span></Link>
          </div>
        </aside>
        <div className="market-content">{children}</div>
      </div>

      <dialog ref={mobileNav} className="market-dialog market-mobile-nav" aria-labelledby="market-mobile-label" onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="market-dialog-content">
          <div className="market-dialog-title"><h2 id="market-mobile-label">Markets</h2><button type="button" className="market-icon" aria-label="Close market navigation" onClick={() => mobileNav.current?.close()}><X size={18} aria-hidden="true" /></button></div>
          <MarketNavigation active={active} onSelect={() => mobileNav.current?.close()} />
          <div className="market-sidebar-bottom">
            <Link href="/dashboard/" onClick={() => mobileNav.current?.close()}><ArrowUpRight size={16} aria-hidden="true" /><span>Economy dashboard</span></Link>
            <Link href="/" onClick={() => mobileNav.current?.close()}><ArrowLeft size={16} aria-hidden="true" /><span>Main website</span></Link>
          </div>
        </div>
      </dialog>
      <dialog ref={searchDialog} className="market-dialog market-search-dialog" aria-labelledby="market-search-label" onClose={() => setQuery("")} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
        <div className="market-dialog-content">
          <div className="market-dialog-title"><h2 id="market-search-label">Search markets</h2><button type="button" className="market-icon" aria-label="Close market search" onClick={() => searchDialog.current?.close()}><X size={18} aria-hidden="true" /></button></div>
          <form className="market-search-field" onSubmit={(event) => {
            event.preventDefault();
            if (results[0]) {
              searchDialog.current?.close();
              const href = results[0].href;
              if (location.hash === href) document.getElementById(href.slice(1))?.scrollIntoView();
              else location.hash = href;
            }
          }}>
            <Search size={17} aria-hidden="true" />
            <input ref={searchField} type="search" aria-label="Name or ticker" placeholder="Name or ticker" value={query} onChange={(event) => setQuery(event.target.value)} />
          </form>
          <ul className="market-search-results" aria-label="Search results">
            {results.map(({ name, detail, href }) => (
              <li key={href}><a href={href} onClick={() => searchDialog.current?.close()}><span>{name}<small>{detail}</small></span><ArrowUpRight size={15} aria-hidden="true" /></a></li>
            ))}
          </ul>
          {results.length === 0 && <p className="market-empty" role="status">No markets match “{query}”.</p>}
        </div>
      </dialog>
    </div>
  );
}

function MarketNavigation({ active, onSelect }: { active: string; onSelect?: () => void }) {
  return (
    <nav aria-label="Market sections" className="market-navigation">
      {navigation.map(({ id, label, icon: Icon }) => (
        <a key={id} href={`#${id}`} title={label} aria-label={label} aria-current={active === id ? "location" : undefined} onClick={onSelect}>
          <Icon size={16} aria-hidden="true" />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
