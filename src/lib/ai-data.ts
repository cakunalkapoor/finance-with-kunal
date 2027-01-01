import type {
  AICapexPlan,
  AIDeal,
  AIFigure,
  AIFundingQuarter,
  AIIndexSeries,
  AILayoffMonth,
  AISeriesPoint,
  AIStock,
} from "@/types";

/*
 * Data for the /ai page.
 *
 * Two kinds of data live here, and the difference matters:
 *
 *   1. AI_STOCKS — real Yahoo Finance quotes on the site's normal daily
 *      cadence. GENERATED: `npm run fetch:ai && npm run patch:ai` rewrites the
 *      marked block below. Don't hand-edit it.
 *
 *   2. Research figures — verified against company, agency and research releases.
 *      "AI revenue" is a run-rate a CFO chose to say out loud on a call, not a
 *      reported segment; layoff attribution is one outplacement firm's monthly
 *      press release; private deal terms are whatever the parties announced.
 *      Each figure therefore carries `source`, `sourceUrl` and `asOf`, and the
 *      UI renders all three. If a number can't be sourced it doesn't go on the
 *      page — same rule as index P/E on the markets tables.
 *
 * MAINTENANCE: research releases follow different schedules: quarterly earnings,
 * monthly layoffs and biweekly Census data (also available through its public API).
 * `AI_DATA_ASOF` is the honest research review date
 * shown on the page — bump it whenever you revise the curated figures, and
 * leave it alone when only the stock quotes refresh.
 */

/** Date the curated (non-quote) figures on /ai were last reviewed. */
export const AI_DATA_ASOF = "Dec 28, 2026";

const OCTOBER_FUNDING_URL = "https://news.crunchbase.com/venture/october-2026-global-startup-funding-strong-china-deepseek/";
const NOVEMBER_FUNDING_URL = "https://news.crunchbase.com/venture/november-2026-global-startup-funding-anthropic-ipo-numbers/";
export const AMAZON_Q3_FILING = "https://www.sec.gov/Archives/edgar/data/1018724/000101872426000040/amzn-20260930.htm";

/* ── Company AI revenue ─────────────────────────────────────────────────────
   Note how few of these are reported segment figures. Amazon gives a run rate
   on the call and nothing in the 10-Q ties to it; TSMC gives a company-defined
   revenue share rather than a standalone segment. Google Cloud is a reported
   segment, and NVIDIA Data Center is a reported market platform. Anthropic
   figures come from the IPO prospectus, and OpenAI remains privately held. The `detail`
   line says which is which, because a run rate, a revenue mix and a reported
   segment are not the same class of number. */
export const AI_REVENUE: AIFigure[] = [
  {
    id: "nvda-dc",
    label: "NVIDIA Data Center",
    value: "$107.6B",
    detail: "Reported Data Center market-platform revenue · quarter ended Oct 25, 2026 · +110% YoY · +21% QoQ · Form 10-Q filed Dec 9",
    source: "NVIDIA Q3 FY2027 Form 10-Q",
    sourceUrl:
      "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm",
    asOf: "2026-12-09",
  },
  {
    id: "avgo-ai-semis",
    label: "Broadcom AI semiconductors",
    value: "$22.3B",
    detail: "Reported AI semiconductor revenue · quarter ended Nov 1, 2026 · +245% YoY",
    source: "Broadcom Q4 FY2026 earnings release",
    sourceUrl:
      "https://www.sec.gov/Archives/edgar/data/1730168/000173016826000089/avgo-11012026x8kxex99.htm",
    asOf: "2026-12-09",
  },
  {
    id: "dell-ai-servers",
    label: "Dell AI-optimized servers",
    value: "$22.0B",
    detail: "Reported product revenue within Infrastructure Solutions Group · quarter ended Oct 30, 2026 · +291% YoY",
    source: "Dell Q3 FY2027 results",
    sourceUrl:
      "https://investors.delltechnologies.com/sec-filings/all-sec-filings/content/0001571996-26-000050/exhibit991earnings8kq3fy27.htm",
    asOf: "2026-11-24",
  },
  {
    id: "anthropic",
    label: "Anthropic",
    value: "$17.0B",
    detail:
      "Reported company revenue for the three months ended Sep 30, 2026 · Nasdaq-listed as ANT since Nov 19",
    source: "Anthropic final IPO prospectus",
    sourceUrl:
      "https://www.sec.gov/Archives/edgar/data/2130357/000162828026074944/anthropicpbc-424b4.htm",
    asOf: "2026-11-19",
  },
  /* REMOVED: "Microsoft AI business, $37B annual run rate" (FY26 Q2, Jan 2026).
     Microsoft RETIRED that standalone revenue metric. The FY26 Q4 release of
     2026-07-29 (quarter ended 2026-06-30) includes several cloud and AI
     adoption/usage measures but no successor standalone AI revenue figure:
     https://news.microsoft.com/source/2026/07/29/microsoft-cloud-and-ai-strength-fuels-fourth-quarter-results-4/
     So the number was 200 days old with no successor to refresh it to.

     Do NOT substitute Azure here. That release reports "Azure revenue surpassed
     $100 billion for the first time" — a FULL-YEAR FY2026 figure for the whole
     cloud business, not an AI run rate and not annualised. Putting it in an
     AI-revenue card would overstate AI revenue by a wide margin, the exact
     category error this page exists to avoid.

     Paid M365 Copilot seats are an adoption measure, not revenue, so that figure
     sits in AI_ADOPTION instead. If Microsoft resumes disclosing an AI revenue
     figure, add it back here. */
  {
    id: "gcp",
    label: "Google Cloud",
    value: "$30.7B",
    detail: "Reported segment, Q3 2026 · +103% YoY · $560.8B Cloud backlog in the Q3 filing; includes non-AI cloud services",
    source: "Alphabet Q3 2026 results and 10-Q",
    sourceUrl: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm",
    asOf: "2026-10-28",
  },
  {
    id: "orcl-oci",
    label: "Oracle Cloud Infrastructure",
    value: "$10.04B",
    detail:
      "Reported IaaS revenue, including non-AI workloads · quarter ended Nov 30, 2026 · +146% YoY · $42B in new cloud infrastructure contracts signed during the quarter",
    source: "Oracle Q2 FY2027 earnings release",
    sourceUrl: "https://www.sec.gov/Archives/edgar/data/1341439/000119312526495937/orcl-ex99_1.htm",
    asOf: "2026-12-14",
  },
  {
    id: "databricks-run-rate",
    label: "Databricks company revenue run rate",
    value: "$8B+",
    detail: "Company-wide annualized revenue pace disclosed for Q3 2026 · over 70% YoY growth · includes data and AI products",
    source: "Databricks Dec 16 financing and revenue announcement",
    sourceUrl: "https://www.databricks.com/company/newsroom/press-releases/databricks-surpasses-8-billion-revenue-run-rate-growing-70-year",
    asOf: "2026-12-16",
  },
  {
    id: "jabil-ai-revenue",
    label: "Jabil FY2027 AI revenue outlook",
    value: "~$27.6B",
    detail: "Management forecast for full fiscal year ending August 2027 · +92% YoY · issued with preliminary Q1 results",
    source: "Jabil Q1 FY2027 results",
    sourceUrl: "https://www.sec.gov/Archives/edgar/data/898293/000162828026079456/jbl-20261216ex991.htm",
    asOf: "2026-12-16",
  },
  {
    id: "tsmc-ai-accelerators",
    label: "TSMC AI accelerator revenue",
    value: "High-teens %",
    detail:
      "Management-reported share of FY2025 total revenue · GPUs, ASICs and HBM controllers for data-center training and inference; CPUs excluded · not a standalone segment",
    source: "TSMC FY2025 results call",
    sourceUrl:
      "https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-01/51d09df96cd89ac19d65af39032b038dc2896a24/TSMC%204Q25%20Transcript.pdf",
    asOf: "2026-01-15",
  },
  {
    id: "openai",
    label: "OpenAI",
    value: "~$50B",
    detail:
      "Annualized revenue pace reported in early December · private-company estimate · full-year revenue will cover a different period",
    source: "The Wall Street Journal via TechCrunch",
    sourceUrl: "https://techcrunch.com/2026/12/04/openais-annualized-revenue-reportedly-hovers-at-50b/",
    asOf: "2026-12-04",
  },
  {
    id: "aws-ai",
    label: "AWS AI business (last disclosed)",
    value: "$25B+",
    detail: "AI-business annual run rate disclosed on the Q2 call · Q3 total AWS sales of $46B include the entire cloud business",
    source: "Amazon Q2 results call",
    sourceUrl: "https://www.aboutamazon.com/news/company-news/amazon-ceo-andy-jassy-aws-revenue-growth-q2-2026-earnings",
    asOf: "2026-07-30",
  },
];

/* ── Capex ──────────────────────────────────────────────────────────────────
   The single biggest number on the page. Guidance was raised repeatedly
   through 2026, so each row carries the figure as most recently published
   rather than the one given in January — and `raised` flags the ones that
   moved, because the revision is itself the story.

   `priorYear` is deliberately taken from ONE source for all four companies
   (Epoch AI's hyperscaler tracker, compiled from 10-Q/10-K filings) rather
   than four separate press reports. That keeps the historical comparison on a
   calendar-quarter basis and inclusive of new finance leases.

   Current guidance still follows each company's own reporting convention:
   Alphabet guides cash purchases of property and equipment, Meta includes
   principal payments on finance leases, and Microsoft's July update moved
   some future data-centre leases from finance to operating leases. The sum is
   therefore a useful directional spending envelope, not a GAAP-comparable
   accounting total. */
export const AI_CAPEX_PRIOR_YEAR_SOURCE = {
  label: "Epoch AI hyperscaler capex tracker (SEC 10-Q/10-K)",
  url: "https://epoch.ai/data-insights/hyperscaler-capex-trend",
  asOf: "2026-02-27",
} as const;

export const AI_CAPEX: AICapexPlan[] = [
  {
    company: "Amazon",
    ticker: "AMZN",
    low: 220,
    high: 220,
    priorYear: 134.7,
    raised: true,
    note: "Reaffirmed at Q3; raised from $200B at Q2 · cash capital expenditures, including infrastructure outside AWS",
    source: "Amazon Q3 2026 results",
    sourceUrl:
      "https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/",
    asOf: "2026-10-29",
  },
  {
    company: "Alphabet",
    ticker: "GOOGL",
    low: 195,
    high: 205,
    priorYear: 93.1,
    raised: true,
    note: "Reaffirmed at Q3 · cash purchases of property and equipment; lease commitments disclosed separately",
    source: "Alphabet Q3 2026 call transcript",
    sourceUrl:
      "https://stockanalysis.com/stocks/googl/transcripts/712854-q3-2026/",
    asOf: "2026-10-28",
  },
  {
    company: "Microsoft",
    ticker: "MSFT",
    low: 170,
    high: 170,
    priorYear: 108.3,
    raised: false,
    note: "Calendar-2026 spending estimate reduced from about $175B because third-party capacity deliveries shifted into fiscal H2; includes the company's lease-recognition convention",
    source: "Microsoft FY27 Q1 earnings call",
    sourceUrl: "https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1",
    asOf: "2026-10-28",
  },
  {
    company: "Meta",
    ticker: "META",
    low: 135,
    high: 145,
    priorYear: 72.5,
    raised: true,
    note: "Q3 range narrowed from $130–145B to $135–145B · includes principal payments on finance leases",
    source: "Meta Q3 2026 results",
    sourceUrl:
      "https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx",
    asOf: "2026-10-21",
  },
];

/* The aggregate is COMPUTED from the four per-company plans above, not curated.
   Two reasons. First, third-party totals disagree — $630B, $690B and $725B were
   all in circulation in August 2026 — because they mix January guidance with
   mid-year raises, and arbitrating between them means picking a number. Second,
   a hand-typed total drifts from the bars it claims to sum: the old "~$725B"
   was cited to a February report, before three of the four raised, while the
   chart beside it already showed $710–760B. Summing the sourced parts is both
   self-consistent and independently checkable — every component links to the
   company's own report in the capex chart. Company definitions differ, as the
   notes above disclose, so the result is directional rather than a uniform
   accounting measure. */
const capexLow = AI_CAPEX.reduce((sum, p) => sum + p.low, 0);
const capexHigh = AI_CAPEX.reduce((sum, p) => sum + p.high, 0);
const capexPrior = AI_CAPEX.reduce((sum, p) => sum + p.priorYear, 0);

export const AI_CAPEX_CONTEXT: AIFigure[] = [
  {
    id: "capex-total",
    label: "Combined 2026 capex plans",
    value: `$${capexLow}–${capexHigh}B`,
    detail: `Four hyperscalers, summed from company guidance · displayed 2025 series totals $${Math.round(capexPrior)}B, but current reporting bases differ, especially for leases`,
    source: "Derived · four issuer links in capex chart",
    sourceUrl: "#hyperscaler-capex",
    asOf: "2026-10-29",
  },
  {
    // The IEA publishes a 2025 baseline and a 2030 projection — it does NOT
    // publish a 2026 demand figure, so this card states the horizon explicitly.
    id: "power",
    label: "Data-centre electricity demand",
    value: "950 TWh",
    detail:
      "IEA projection for 2030 — roughly double 2025's 485 TWh · electricity use by AI-focused data centres triples over the period",
    source: "IEA, Key Questions on Energy and AI",
    sourceUrl: "https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary",
    asOf: "2026-04-16",
  },
  {
    id: "backlog",
    label: "Google Cloud + AWS backlog",
    value: "$1.14T",
    detail:
      "Google Cloud $560.8B + AWS $578B at September 30 · different cloud contract measures and recognition horizons; not AI-only revenue",
    source: "Alphabet Q3 10-Q",
    sourceUrl: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000084/goog-20260930.htm",
    asOf: "2026-10-29",
  },
];

/* ── Chips & supply chain ─────────────────────────────────────────────────
   The page presents every monetary amount in USD. These two issuers report in
   local currency, so their cards translate the original figures at the named
   results-date exchange rate and round to the nearest $0.1B.

   SK hynix: ₩104.6155T revenue and ₩83.3338T operating profit / 1,326.8101 KRW per USD.
   ASML: €44–45B guidance and €11.662B quarterly sales × 1.1204 USD per EUR. */
export const AI_FX_SOURCES = {
  skHynix: {
    label: "Yahoo Finance USD/KRW daily close",
    url: "https://finance.yahoo.com/quote/USDKRW=X/history/",
    asOf: "2026-10-28",
    krwPerUsd: 1326.81005859375,
  },
  asml: {
    label: "Yahoo Finance EUR/USD daily close",
    url: "https://finance.yahoo.com/quote/EURUSD=X/history/",
    asOf: "2026-10-14",
    usdPerEur: 1.1204,
  },
} as const;

const usdBnFromKrwTn = (krwTn: number) =>
  ((krwTn * 1000) / AI_FX_SOURCES.skHynix.krwPerUsd).toFixed(1);
const usdBnFromEurBn = (eurBn: number) =>
  (eurBn * AI_FX_SOURCES.asml.usdPerEur).toFixed(1);

export const AI_CHIPS: AIFigure[] = [
  {
    id: "sk-hynix-hbm4e",
    label: "SK hynix HBM4E capacity per stack",
    value: "32 GB",
    detail: "SK hynix began mass production of its eight-layer memory stack for AI systems. The 48 GB version it sampled in June uses twelve layers.",
    source: "SK hynix production announcement",
    sourceUrl: "https://news.skhynix.com/en/mass-production-hbm4e/",
    asOf: "2026-12-27",
  },
  {
    id: "micron",
    label: "Micron Q1 FY2027 revenue",
    value: "$63.61B",
    detail: "Quarter ended Dec 3, 2026 · +366% YoY · Cloud Memory $20.91B and Core Data Center $20.89B together include non-AI data center demand",
    source: "Micron Q1 FY2027 results",
    sourceUrl: "https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/",
    asOf: "2026-12-17",
  },
  {
    id: "micron-hbm-outlook",
    label: "Micron HBM market outlook",
    value: "~$200B",
    detail: "Management projection for the calendar 2027 industry HBM market · nearly triple 2026 · Micron says its 2027 HBM supply is fully committed",
    source: "Micron Q1 FY2027 prepared remarks",
    sourceUrl: "https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf#page=3",
    asOf: "2026-12-17",
  },
  {
    id: "skhynix",
    label: "SK hynix Q3 2026",
    value: `$${usdBnFromKrwTn(104.6155)}B`,
    detail:
      `Reported K-IFRS revenue · $${usdBnFromKrwTn(83.3338)}B operating profit, 80% margin · translated at the Oct 28 Yahoo USD/KRW close · HBM4 shipments expanding`,
    source: "SK hynix Q3 2026 results",
    sourceUrl: "https://news.skhynix.com/en/q3-2026-business-results/",
    asOf: "2026-10-28",
  },
  {
    id: "tsmc",
    label: "TSMC Q3 2026 revenue",
    value: "$46.72B",
    detail: "Reported company-wide US-dollar revenue · +41.2% YoY · +16.2% QoQ · Q4 guidance $52.3–54.3B; not AI-only revenue",
    source: "TSMC Q3 2026 results",
    sourceUrl: "https://investor.tsmc.com/english/quarterly-results/2026/q3",
    asOf: "2026-10-15",
  },
  {
    id: "asml",
    label: "ASML 2026 guidance",
    value: `$${usdBnFromEurBn(44)}–${usdBnFromEurBn(45)}B`,
    detail:
      `Full-year total net sales guidance, lower end raised · Q3 net sales $${usdBnFromEurBn(11.662)}B · translated at the Oct 14 Yahoo EUR/USD close · sole EUV supplier`,
    source: "ASML Q3 2026 results",
    sourceUrl: "https://www.investor.asml.com/news-releases/news-release-details/asml-reports-eu11.7-billion-total-net-sales-and-eu5.0-billion-net-income-q3-2026",
    asOf: "2026-10-14",
  },
  {
    id: "hbm",
    label: "HBM market share estimate",
    value: "44%",
    detail:
      "Counterpoint estimate of SK hynix's global HBM revenue share in Q3 2026, down from 56% a year earlier · the tracker table lists Samsung at 35% and Micron at 21%",
    source: "Counterpoint Research",
    sourceUrl: "https://counterpointresearch.com/en/insights/global-dram-and-hbm-market-share",
    asOf: "2026-12-10",
  },
];

/* ── Labour ─────────────────────────────────────────────────────────────────
   Attribution, not measurement. Challenger counts the reason an employer gives
   in its own announcement — so this tracks how willing companies are to SAY
   "AI", which is not the same as how many jobs AI displaced. The card says so.
   Monthly counts are included where Challenger publishes both the attributed
   and total cuts; June is reported directly, not interpolated. */
export const AI_LAYOFF_MONTHS: AILayoffMonth[] = [
  { month: "Jan 2026", aiSharePct: 7 },
  { month: "Feb 2026", aiSharePct: 10 },
  { month: "Mar 2026", aiSharePct: 25 },
  { month: "Apr 2026", aiSharePct: 26 },
  { month: "May 2026", aiSharePct: 40, aiCuts: 38579, totalCuts: 97006 },
  { month: "Jun 2026", aiSharePct: 31, aiCuts: 14029, totalCuts: 45849 },
  { month: "Jul 2026", aiSharePct: 33, aiCuts: 10970, totalCuts: 33429 },
  { month: "Aug 2026", aiSharePct: 7, aiCuts: 3462, totalCuts: 52881 },
  { month: "Sep 2026", aiSharePct: 9, aiCuts: 3961, totalCuts: 43281 },
  { month: "Oct 2026", aiSharePct: 3, aiCuts: 1265, totalCuts: 43994 },
  { month: "Nov 2026", aiSharePct: 28, aiCuts: 20992, totalCuts: 75321 },
];

export const AI_LABOUR: AIFigure[] = [
  {
    id: "cuts-ytd",
    label: "AI-attributed US job cuts",
    value: "142,393",
    detail: "Employer-announced cuts citing AI through November 2026 · about 21% of all announced cuts",
    source: "Challenger, Gray & Christmas",
    sourceUrl:
      "https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf",
    asOf: "2026-12-03",
  },
  {
    id: "leading-reason",
    label: "November AI-attributed cuts",
    value: "20,992",
    detail: "About 28% of November announcements · market and economic conditions were the most cited reason",
    source: "Challenger, Gray & Christmas",
    sourceUrl:
      "https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf",
    asOf: "2026-12-03",
  },
  {
    id: "concentration",
    label: "Technology cuts, all reasons",
    value: "178,450",
    detail:
      "Through November, about 26% of all announced cuts · includes all reasons reported by technology employers",
    source: "Challenger, Gray & Christmas",
    sourceUrl:
      "https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf",
    asOf: "2026-12-03",
  },
  {
    id: "total-falling",
    label: "Total announced cuts, November",
    value: "75,321",
    detail: "Up 71% from October · includes all stated reasons",
    source: "Challenger, Gray & Christmas",
    sourceUrl:
      "https://www.challengergray.com/wp-content/uploads/2026/12/Challenger-Report-November-2026.pdf",
    asOf: "2026-12-03",
  },
];

/* ── Private capital ──────────────────────────────────────────────────────
   Q1 uses Crunchbase's March 31 snapshot: about $242B of a $300B total went
   to AI, or roughly 80%. Q2 uses the July 1 snapshot: $205B total and "more
   than 70%" to AI; 70 stores that published floor because the chart type
   requires a number. These vintages are deliberately retained for the quarter
   view and do not sum to Crunchbase's later Aug. 3 revision of the H1 total to
   $515B. */
export const AI_FUNDING_QUARTERS: AIFundingQuarter[] = [
  { quarter: "Q1 2026", totalUsdBn: 300, aiSharePct: 80 },
  { quarter: "Q2 2026", totalUsdBn: 205, aiSharePct: 70 },
  { quarter: "Q3 2026", totalUsdBn: 159, aiSharePct: 64 },
];

export const AI_DEALS: AIDeal[] = [
  {
    company: "Databricks",
    round: "Strategic funding",
    amount: 4,
    valuation: 236,
    date: "2026-12-16",
    leadInvestors: "TPG, Clearlake, J.P. Morgan Asset Management, T. Rowe Price",
    source: "Databricks",
    sourceUrl: "https://www.databricks.com/company/newsroom/press-releases/databricks-surpasses-8-billion-revenue-run-rate-growing-70-year",
  },
  {
    company: "Ramp",
    round: "Primary financing",
    amount: 3,
    valuation: 78,
    date: "2026-12-16",
    leadInvestors: "Coatue Management, Thrive Capital, Founders Fund, TPG",
    source: "Ramp",
    sourceUrl: "https://www.prnewswire.com/news-releases/ramp-raises-3-billion-at-78-billion-valuation-to-help-businesses-save-more-money-and-get-more-done-302968806.html",
  },
  {
    company: "Physical Intelligence",
    round: "Reported financing",
    amount: 1.5,
    valuation: 20.6,
    date: "2026-12-16",
    leadInvestors: "Avenir, Lux Capital",
    source: "Crunchbase News, citing Forbes",
    sourceUrl: "https://news.crunchbase.com/venture/biggest-funding-rounds-databricks-ramp-physical-intelligence/",
  },
  {
    company: "Cyera",
    round: "Series H",
    amount: 1,
    valuation: 20,
    date: "2026-12-16",
    leadInvestors: "Cyberstarts",
    source: "Cyera",
    sourceUrl: "https://www.cyera.com/press-releases/cyera-raises-1-billion-to-deliver-the-intelligent-platform-needed-to-secure-the-agentic-enterprise",
  },
  {
    company: "Terray Therapeutics",
    round: "Series C",
    amount: 0.157,
    date: "2026-12-16",
    leadInvestors: "Apandion",
    source: "Terray Therapeutics",
    sourceUrl: "https://www.terraytx.ai/news/terray-series-c-157million/",
  },
  {
    company: "Halter",
    round: "Series F",
    amount: 0.255,
    valuation: 5.3,
    date: "2026-12-15",
    leadInvestors: "Blackbird",
    source: "Halter",
    sourceUrl: "https://www.halterhq.com/en-us/series-f",
  },
  {
    company: "Irregular",
    round: "Series B",
    amount: 0.2,
    date: "2026-12-15",
    leadInvestors: "Greenoaks",
    source: "Irregular",
    sourceUrl: "https://www.irregular.com/research/frontier-ai-security-cannot-trail-capability",
  },
  {
    company: "ClickHouse",
    round: "Series E",
    amount: 0.5,
    valuation: 25,
    date: "2026-12-14",
    leadInvestors: "Growth Equity at Goldman Sachs Alternatives",
    source: "ClickHouse",
    sourceUrl: "https://clickhouse.com/blog/clickhouse-raises-500-million-series-e",
  },
  {
    company: "NetBox Labs",
    round: "Series C · disclosed minimum",
    amount: 0.085,
    date: "2026-12-14",
    leadInvestors: "Lead Edge Capital",
    source: "NetBox Labs",
    sourceUrl: "https://netboxlabs.com/news/netbox-labs-85-million-series-c-funding/",
  },
  {
    company: "Karman Industries",
    round: "Series B",
    amount: 0.32,
    valuation: 1.6,
    date: "2026-12-11",
    leadInvestors: "Interlagos and Riot Ventures",
    source: "Karman Industries",
    sourceUrl:
      "https://www.globenewswire.com/news-release/2026/12/11/3419919/0/en/karman-industries-raises-320-million-to-build-modern-thermal-and-power-infrastructure-with-over-3gw-of-data-center-demand.html",
  },
  {
    company: "Isomorphic Labs",
    round: "Series C",
    amount: 5,
    date: "2026-11-17",
    leadInvestors: "Greenoaks and Sequoia Capital",
    source: "Isomorphic Labs",
    sourceUrl: "https://storage.googleapis.com/isomorphiclabs-website-public-artifacts/ISOMORPHIC_LABS_FUNDING_17-11-26.pdf#page=1",
  },
  {
    company: "OpenAI",
    round: "Reported first close of a targeted $20B round",
    amount: 11,
    date: "2026-11-06",
    source: "Crunchbase, corroborating Bloomberg’s initial report",
    sourceUrl: NOVEMBER_FUNDING_URL,
  },
  {
    company: "DeepSeek",
    round: "Reported second round",
    amount: 15.9,
    valuation: 90,
    date: "2026-10-29",
    leadInvestors: "Chinese technology and state-backed investors",
    source: "Crunchbase",
    sourceUrl: OCTOBER_FUNDING_URL,
  },
  {
    company: "EliseAI",
    round: "New funding · round not specified",
    amount: 0.35,
    valuation: 4,
    date: "2026-09-29",
    leadInvestors: "Andreessen Horowitz (a16z), Bessemer Venture Partners",
    source: "EliseAI",
    sourceUrl: "https://www.globenewswire.com/news-release/2026/09/29/3370681/0/en/eliseai-raises-350-million-at-4-billion-valuation-to-bring-ai-deeper-into-housing-and-healthcare-operations.html",
  },
  {
    company: "Modulate",
    round: "New funding · round not specified",
    amount: 0.025,
    date: "2026-09-28",
    leadInvestors: "Future Ventures; Hyperplane and Lakestar participating",
    source: "Modulate",
    sourceUrl: "https://www.modulate.ai/press-releases/modulate-raises-25m-to-scale-its-lead-in-frontier-audio-native-ai",
  },
  {
    "company": "Enveda",
    "round": "Series E",
    "amount": 0.311,
    "date": "2026-09-23",
    "leadInvestors": "Catalio Capital Management",
    "source": "Enveda",
    "sourceUrl": "https://enveda.com/news/enveda-raises-311-million/"
  },
  {
    "company": "Basecamp Research",
    "round": "Series C",
    "amount": 0.14,
    "date": "2026-09-23",
    "leadInvestors": "S32",
    "source": "Basecamp Research \u00b7 corrected Sep 24",
    "sourceUrl": "https://www.prnewswire.com/news-releases/basecamp-research-raises-140m-to-advance-ai-designed-therapeutics-302887617.html"
  },

  {
    company: "Crusoe",
    round: "Series F · initial close; anticipated total",
    amount: 3.9,
    valuation: 30.9,
    date: "2026-09-17",
    leadInvestors: "Atreides, Mubadala Capital, Valor Equity Partners",
    source: "Crusoe",
    sourceUrl: "https://www.crusoe.ai/resources/newsroom/crusoe-announces-series-f-funding",
  },
  {
    company: "Profound",
    round: "Series D",
    amount: 0.18,
    valuation: 1.8,
    date: "2026-09-15",
    leadInvestors: "Sequoia, Kleiner Perkins",
    source: "Profound",
    sourceUrl:
      "https://www.tryprofound.com/newsroom/profound-raises-usd180m-series-d-at-usd1-8b-valuation-to-build-the-ai-platform-for-marketing-teams",
  },
  {
    company: "Databricks",
    round: "Growth funding",
    amount: 5,
    valuation: 190,
    date: "2026-08-13",
    leadInvestors: "Coatue, Blackstone, MGX, T. Rowe Price, Sixth Street Growth",
    source: "Reuters",
    sourceUrl:
      "https://www.investing.com/news/stock-market-news/databricks-valued-at-190-billion-in-latest-funding-round-4858466",
  },
  {
    company: "Anthropic",
    round: "Series H",
    amount: 65,
    valuation: 965,
    date: "2026-05-28",
    leadInvestors: "Altimeter, Dragoneer, Greenoaks, Sequoia",
    source: "Anthropic",
    sourceUrl: "https://www.anthropic.com/news/series-h",
  },
  {
    company: "OpenAI",
    round: "Late-stage · committed capital",
    amount: 122,
    valuation: 852,
    date: "2026-03-31",
    leadInvestors: "Amazon, NVIDIA, SoftBank, Microsoft & others",
    source: "OpenAI",
    sourceUrl: "https://openai.com/index/accelerating-the-next-phase-ai/",
  },
  {
    company: "Anthropic",
    round: "Series G",
    amount: 30,
    valuation: 380,
    date: "2026-02-12",
    leadInvestors: "GIC, Coatue, D. E. Shaw Ventures & others",
    source: "Anthropic",
    sourceUrl:
      "https://www.anthropic.com/news/anthropic-raises-30-billion-series-g-funding-380-billion-post-money-valuation",
  },
];

/* Crunchbase revised H1 reported funding from $510B (data as of July 1) to
   $515B (data as of Aug. 3). The quarter cards above intentionally retain the
   earlier components because Crunchbase did not publish revised Q1/Q2 splits.
   The $217B concentration figure combines OpenAI's $122B in committed capital
   with Anthropic's announced $65B Series H and $30B Series G. */
export const AI_PRIVATE_CAPITAL: AIFigure[] = [
  {
    id: "frontier-lab-share",
    label: "OpenAI and Anthropic’s share of frontier AI funding",
    value: "70%",
    detail: "The two companies raised $228B of the $325B in private funding for frontier AI labs worldwide from January 1 through December 7, 2026.",
    source: "Crunchbase",
    sourceUrl: "https://news.crunchbase.com/ai/venture-funding-startups-2026-charts-data/",
    asOf: "2026-12-23",
  },
  {
    id: "monthly-ai-share-range",
    label: "AI’s monthly share of global venture funding",
    value: "56–92%",
    detail: "AI startups raised more than half of all venture funding in each of the first 11 months of 2026. Their share peaked in February and reached its low in March.",
    source: "Crunchbase",
    sourceUrl: "https://news.crunchbase.com/ai/venture-funding-startups-2026-charts-data/",
    asOf: "2026-12-23",
  },
  {
    id: "november-share",
    label: "AI share of November venture funding",
    value: "75%",
    detail: "$37B in AI-related funding from $50B worldwide · figures rounded in the Dec 2 data snapshot",
    source: "Crunchbase",
    sourceUrl: NOVEMBER_FUNDING_URL,
    asOf: "2026-12-03",
  },
  {
    id: "october-share",
    label: "AI share of October venture funding",
    value: "66%",
    detail: "$59B in global venture funding · Nov 2 data snapshot",
    source: "Crunchbase",
    sourceUrl: OCTOBER_FUNDING_URL,
    asOf: "2026-11-03",
  },
  {
    id: "h1-total",
    label: "Reported global venture funding, H1 2026",
    value: "$515B",
    detail: "Crunchbase's Aug. 3 revised snapshot · a record half-year, above the $440B reported for all of 2025",
    source: "Crunchbase",
    sourceUrl:
      "https://news.crunchbase.com/venture/data-billion-dollar-rounds-set-global-funding-record-july-2026/",
    asOf: "2026-08-04",
  },
  {
    id: "ai-share",
    label: "AI share of Q3 funding",
    value: "64%",
    detail: "$102B of $159B in reported global venture funding · Oct 2 snapshot",
    source: "Crunchbase",
    sourceUrl: "https://news.crunchbase.com/venture/q3-2026-global-startup-funding-ai-billion-dollar-rounds-exits-data/",
    asOf: "2026-10-05",
  },
  {
    id: "two-companies",
    label: "OpenAI and Anthropic announcements in H1 2026",
    value: "$217B",
    detail:
      "OpenAI committed capital plus Anthropic's two announced rounds · calculated at about 42% of the later revised $515B H1 total",
    source: "Derived · deal and H1 evidence on page",
    sourceUrl: "#private-capital-evidence",
    asOf: "2026-08-04",
  },
  {
    id: "latest-quarter",
    label: "Global venture funding, Q3 2026",
    value: "$159B",
    detail: "All sectors · 27 billion-dollar rounds · compared with a revised $212B in Q2 · Oct 2 snapshot",
    source: "Crunchbase",
    sourceUrl: "https://news.crunchbase.com/venture/q3-2026-global-startup-funding-ai-billion-dollar-rounds-exits-data/",
    asOf: "2026-10-05",
  },
];

/* ── Adoption ───────────────────────────────────────────────────────────────
   The Census Bureau's BTOS is a nationally representative, biweekly measure
   of US nonfarm employer-business AI use. The Dec. 17 release (cycle 202625)
   has a Nov. 16–29 reference period and Nov. 30–Dec. 13 collection period.
   Current core questions label the technology SI (formerly AI); retain that wording
   when describing this snapshot rather than implying a new like-for-like trend.
   National and employment-size point estimates come from the official workbooks. */
export const AI_ADOPTION_PERIOD = "Nov 16–29, 2026";
export const AI_ADOPTION_RELEASE = "Dec 17, 2026";

export const AI_ADOPTION_BY_SIZE: AISeriesPoint[] = [
  { label: "1–4 employees", value: 23.1 },
  { label: "5–9 employees", value: 24.2 },
  { label: "10–19 employees", value: 26.6 },
  { label: "20–49 employees", value: 28.7 },
  { label: "50–99 employees", value: 32.8 },
  { label: "100–249 employees", value: 38.7 },
  { label: "250+ employees", value: 48.1 },
];

/** Latest national point estimate, duplicated for the chart's legacy tuple API. */
export const AI_ADOPTION_NATIONAL_RANGE: [number, number] = [24.7, 24.7];

export const AI_ADOPTION: AIFigure[] = [
  {
    id: "btos-headline",
    label: "US employer businesses using AI/SI",
    value: "24.7%",
    detail:
      `Used AI/SI in any business function in the prior two weeks · ${AI_ADOPTION_PERIOD} reference period`,
    source: "US Census Bureau BTOS",
    sourceUrl: "https://www.census.gov/hfp/btos/downloads/National.xlsx",
    asOf: "2026-12-17",
  },
  {
    id: "btos-expected",
    label: "Expect to use AI/SI within 6 months",
    value: "29.0%",
    detail: `National BTOS point estimate · ${AI_ADOPTION_PERIOD} reference period`,
    source: "US Census Bureau BTOS",
    sourceUrl: "https://www.census.gov/hfp/btos/downloads/National.xlsx",
    asOf: "2026-12-17",
  },
  {
    id: "openai-enterprise-agentic-output",
    label: "Agentic share of OpenAI enterprise output",
    value: "76%",
    detail:
      "Share of measured output tokens from agentic products across OpenAI enterprise customers in November 2026 · 38% six months earlier",
    source: "OpenAI Enterprise Signals",
    sourceUrl: "https://openai.com/signals/enterprise-data/",
    asOf: "2026-12-15",
  },
  {
    /* A paid-seat count beats extrapolating a time-limited survey response as an
       adoption signal — someone is being billed for it — but it counts SEATS,
       not people using them, so it is labelled that way. */
    id: "m365-copilot-seats",
    label: "Microsoft 365 Copilot paid seats",
    value: "30M+",
    detail: "Quarter ended Jun 30, 2026 · seats licensed, not necessarily active users",
    source: "Microsoft FY26 Q4 results",
    sourceUrl:
      "https://news.microsoft.com/source/2026/07/29/microsoft-cloud-and-ai-strength-fuels-fourth-quarter-results-4/",
    asOf: "2026-07-29",
  },
  {
    id: "chip-price-performance",
    label: "AI-chip performance per US dollar",
    value: "+49%/yr",
    detail:
      "Estimated spending-weighted peak throughput of chips sold, Q1 2023–Q4 2025, in constant 2025 USD · doubles every 1.7 years · not deployed or workload performance",
    source: "Epoch AI",
    sourceUrl: "https://epoch.ai/data-insights/chip-performance-per-dollar",
    asOf: "2026-08-13",
  },
  /* REMOVED: "Magnificent 7 share of S&P 500, ~32%". No source met this page's
     bar. The four candidates disagreed — 31.5%, 31.7%, 32.24% and "about 34%" —
     because they mix float-adjusted index weight with raw market-cap share, and
     the one actually cited was Forbes CONTRIBUTOR content that said 34% while
     the tile claimed 32%. Concentration is a real and relevant point, but it
     needs an index provider that publishes the weight, not a round number
     picked from the middle of a disagreement. */
];

/* AI_STOCKS:START — generated by patch-ai-stocks.mjs; do not edit by hand */
export const AI_STOCKS: AIStock[] = [
  {
    symbol: "MSFT",
    ticker: "MSFT",
    company: "Microsoft",
    layer: "platform",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 457.31,
    asOf: "2026-12-31",
    dailyChange: -1.05,
    weekChange: -2,
    monthChange: -6.14,
    ytdChange: -5.44,
    high52w: 555.8,
    low52w: 352.83,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/MSFT/history/",
    realizedVol: 33.15,
    sparkline: [310.2, 296.03, 308.26, 305.94, 295.04, 287.93, 297.31, 289.86, 280.07, 300.43, 303.68, 309.42, 296.97, 279.83, 274.03, 277.52, 274.73, 261.12, 252.56, 273.24, 270.02, 252.99, 247.65, 267.7, 259.58, 267.66, 256.72, 260.36, 280.74, 282.91, 291.91, 286.15, 268.09, 256.06, 264.46, 244.74, 237.92, 232.9, 234.24, 228.56, 242.12, 235.87, 221.39, 247.11, 241.22, 247.49, 255.02, 245.42, 244.69, 238.73, 239.82, 224.93, 239.23, 240.22, 248.16, 258.35, 263.1, 258.06, 249.22, 255.29, 248.59, 279.43, 280.57, 288.3, 291.6, 286.14, 285.76, 307.26, 310.65, 308.97, 318.34, 332.89, 335.4, 326.79, 342.33, 335.02, 340.54, 337.22, 345.24, 343.77, 338.37, 327.78, 321.01, 316.48, 322.98, 328.66, 334.27, 330.22, 317.01, 315.75, 327.26, 327.73, 326.67, 329.81, 352.8, 369.67, 369.85, 377.43, 374.51, 374.23, 370.73, 374.58, 376.04, 367.75, 388.47, 398.67, 403.93, 411.22, 420.55, 404.06, 410.34, 415.5, 406.22, 416.42, 428.74, 420.72, 425.52, 421.9, 399.12, 406.32, 406.66, 414.74, 420.21, 430.16, 415.13, 423.85, 442.57, 449.78, 446.95, 467.56, 453.55, 437.11, 425.27, 408.49, 406.02, 418.47, 416.79, 417.14, 401.7, 430.59, 435.27, 428.02, 416.06, 416.32, 418.16, 428.15, 410.37, 422.54, 415, 417, 423.46, 443.57, 447.27, 436.6, 430.53, 423.35, 418.95, 429.03, 444.06, 415.06, 409.75, 408.43, 408.21, 396.99, 393.31, 388.56, 391.26, 378.8, 359.84, 388.45, 367.78, 391.85, 435.28, 438.73, 454.27, 450.18, 460.36, 470.38, 474.96, 477.4, 495.94, 498.84, 503.32, 510.05, 513.71, 524.11, 522.04, 520.17, 507.23, 506.69, 495, 509.9, 517.93, 511.46, 517.35, 510.96, 513.58, 523.61, 517.81, 496.82, 510.18, 472.12, 492.01, 483.16, 478.53, 485.92, 487.71, 472.94, 479.28, 459.86, 465.95, 430.29, 401.14, 401.32, 397.23, 392.74, 408.96, 395.55, 381.87, 356.77, 373.46, 370.87, 422.79, 424.62, 414.44, 415.12, 421.92, 418.57, 450.24, 416.67, 390.74, 379.4, 372.97, 390.49, 385.1, 393.82, 381.7, 464.72, 499.99, 495.4, 483.24, 513.53, 499.7, 495.63, 493.78, 516.17, 517.53, 535.07, 529.05, 524.51, 521.91, 530.61, 523.88, 484.52, 492.85, 450, 439.91, 452.15, 466.63, 457.31],
    daily: [466.63, 466.63, 463.73, 461.84, 462.17, 457.31, 457.31],
  },
  {
    symbol: "GOOGL",
    ticker: "GOOGL",
    company: "Alphabet",
    layer: "platform",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 281.25,
    asOf: "2026-12-31",
    dailyChange: -0.28,
    weekChange: -3.98,
    monthChange: -4.71,
    ytdChange: -10.14,
    high52w: 402.62,
    low52w: 262.57,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/GOOGL/history/",
    realizedVol: 41.04,
    sparkline: [139.48, 130.35, 133.35, 143.29, 134.28, 130.4, 134.46, 131.91, 129.87, 136.13, 141.67, 140.15, 133.29, 126.73, 119.64, 114.11, 115.75, 116.05, 108.91, 112.32, 114.54, 111.16, 107.14, 117.97, 108.74, 119.35, 111.78, 107.9, 116.32, 117.47, 121.68, 117.21, 110.34, 107.85, 110.65, 102.8, 98.74, 95.65, 98.68, 96.56, 101.13, 96.29, 86.58, 96.41, 97.43, 97.46, 100.44, 92.83, 90.26, 89.23, 88.23, 87.34, 92.12, 98.02, 99.37, 104.78, 94.57, 94.35, 89.13, 93.65, 90.63, 101.62, 105.44, 103.73, 108.42, 108.87, 105.41, 107.34, 105.57, 117.51, 122.76, 124.61, 124.67, 122.23, 123.53, 122.34, 119.7, 119.48, 125.42, 120.02, 132.58, 128.11, 129.56, 127.46, 129.88, 135.66, 136.38, 137.4, 130.25, 130.86, 137.58, 137.36, 135.6, 122.17, 129.1, 132.59, 135.31, 136.69, 131.86, 134.99, 132.6, 141.49, 139.69, 135.73, 142.65, 146.38, 152.19, 142.38, 149, 140.52, 143.96, 137.14, 135.41, 141.18, 150.77, 150.93, 152.5, 157.73, 154.09, 171.95, 167.24, 168.65, 176.06, 174.99, 172.5, 174.46, 176.79, 179.63, 182.15, 190.6, 185.07, 177.66, 167, 166.66, 163.67, 162.96, 165.62, 163.38, 150.92, 157.46, 163.59, 163.95, 167.06, 163.24, 163.42, 165.27, 171.29, 178.35, 172.49, 164.76, 168.95, 174.71, 189.82, 191.41, 192.76, 191.79, 192.04, 196, 200.21, 204.02, 185.34, 185.23, 179.66, 170.28, 173.86, 165.49, 163.99, 154.33, 145.6, 157.14, 151.16, 161.96, 164.03, 152.75, 166.19, 168.47, 171.74, 173.68, 174.67, 166.64, 178.53, 179.53, 180.19, 185.06, 193.18, 189.13, 201.42, 203.9, 206.09, 212.91, 235, 240.8, 254.72, 246.54, 245.35, 236.57, 253.3, 259.92, 281.19, 278.83, 276.41, 299.66, 320.18, 321.27, 309.29, 307.16, 313.51, 315.15, 328.57, 330, 327.93, 338, 322.86, 305.72, 314.98, 311.76, 298.52, 302.28, 301, 274.34, 295.77, 317.24, 341.68, 344.4, 385.69, 400.8, 396.78, 382.97, 380.34, 368.53, 359.68, 368.03, 337.39, 359.91, 357.18, 346.77, 319.74, 356.13, 354.3, 345.9, 344.82, 346.59, 338.46, 338.5, 349.54, 343.92, 343.5, 351.66, 340.59, 320.21, 279.84, 284.78, 295.77, 265.29, 274.96, 285.39, 268.85, 282.49, 292.91, 281.25],
    daily: [292.91, 292.91, 290.16, 285.55, 282.05, 281.25, 281.25],
  },
  {
    symbol: "AMZN",
    ticker: "AMZN",
    company: "Amazon",
    layer: "platform",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 270.02,
    asOf: "2026-12-31",
    dailyChange: -0.67,
    weekChange: -1.53,
    monthChange: 4.36,
    ytdChange: 16.98,
    high52w: 284.02,
    low52w: 198.79,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/AMZN/history/",
    realizedVol: 33.89,
    sparkline: [162.14, 142.64, 143.98, 157.64, 153.29, 152.6, 153.79, 145.64, 145.52, 161.25, 164.77, 163.56, 154.46, 151.71, 144.35, 124.28, 114.77, 113.06, 107.59, 115.15, 122.35, 109.65, 106.22, 116.46, 109.56, 115.54, 113.55, 122.42, 134.95, 140.8, 143.55, 138.23, 130.75, 127.51, 133.27, 123.53, 113.78, 113, 114.56, 106.9, 119.32, 103.41, 90.98, 100.79, 94.14, 93.41, 94.13, 89.09, 87.86, 85.25, 84, 86.08, 98.12, 97.25, 102.24, 103.39, 97.61, 97.2, 93.5, 94.9, 90.73, 98.95, 98.13, 103.29, 102.06, 102.51, 106.96, 105.45, 105.66, 110.26, 116.25, 120.11, 124.25, 123.43, 125.49, 129.33, 130.36, 129.78, 134.68, 130, 132.21, 139.57, 138.41, 133.22, 133.26, 138.12, 138.23, 140.39, 129.12, 127.12, 127.96, 129.79, 125.17, 127.74, 138.6, 143.56, 145.18, 146.74, 147.03, 147.42, 149.97, 153.42, 151.94, 145.24, 154.62, 155.34, 159.12, 171.81, 174.45, 169.51, 174.99, 178.22, 175.35, 174.42, 178.87, 180.38, 185.07, 186.13, 174.63, 179.62, 186.21, 187.48, 184.7, 180.75, 176.44, 184.3, 183.66, 189.08, 193.25, 200, 194.49, 183.13, 182.5, 167.9, 166.94, 177.06, 177.04, 178.5, 171.39, 186.49, 191.6, 187.97, 186.51, 188.82, 188.99, 187.83, 197.93, 208.18, 202.61, 197.12, 207.89, 227.03, 227.46, 224.92, 223.75, 224.19, 218.94, 225.94, 234.85, 237.68, 229.15, 228.68, 216.58, 212.28, 199.25, 197.95, 196.21, 192.72, 171, 184.87, 172.61, 188.99, 189.98, 193.06, 205.59, 200.99, 205.01, 213.57, 212.1, 209.69, 223.3, 223.41, 225.02, 226.13, 231.44, 214.75, 222.69, 231.03, 228.84, 229, 232.33, 228.15, 231.48, 219.78, 219.51, 216.37, 213.04, 224.21, 244.22, 244.41, 234.69, 220.69, 233.22, 229.53, 226.19, 227.35, 232.52, 226.5, 247.38, 239.12, 239.16, 239.3, 210.32, 198.79, 210.11, 210, 213.21, 207.67, 205.37, 199.34, 209.77, 238.38, 250.56, 263.99, 268.26, 272.68, 264.14, 266.32, 270.64, 246.03, 238.55, 244.39, 232.69, 242.67, 245.34, 247.23, 232.11, 271.58, 274.48, 262.65, 258.63, 266.43, 258.51, 256.78, 253.71, 249.67, 251.52, 262.43, 250, 248, 240.35, 259.3, 266.66, 246.82, 254.12, 254.52, 252.39, 264.38, 274.21, 270.02],
    daily: [274.21, 274.21, 274.04, 273.99, 271.84, 270.02, 270.02],
  },
  {
    symbol: "META",
    ticker: "META",
    company: "Meta Platforms",
    layer: "platform",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 703.13,
    asOf: "2026-12-31",
    dailyChange: -0.29,
    weekChange: -4.58,
    monthChange: 11,
    ytdChange: 6.52,
    high52w: 777.59,
    low52w: 525.72,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/META/history/",
    realizedVol: 44.42,
    sparkline: [331.9, 303.17, 301.71, 237.09, 219.55, 206.16, 210.48, 200.06, 187.61, 216.49, 221.82, 224.85, 222.33, 210.18, 184.11, 200.47, 203.77, 198.62, 193.54, 195.13, 190.78, 175.57, 163.74, 170.16, 160.03, 170.88, 164.7, 169.27, 159.1, 167.11, 180.5, 167.96, 161.78, 160.32, 169.15, 146.29, 140.41, 135.68, 133.45, 126.76, 130.01, 99.2, 90.79, 113.02, 112.05, 111.41, 123.49, 115.9, 119.43, 118.04, 120.34, 130.02, 136.98, 139.37, 151.74, 186.53, 174.15, 172.88, 170.39, 185.25, 179.51, 195.61, 206.01, 211.94, 216.1, 221.49, 212.89, 240.32, 232.78, 233.81, 245.64, 262.04, 272.61, 264.95, 281, 288.73, 286.98, 290.53, 308.87, 294.26, 325.48, 310.73, 301.64, 283.25, 285.5, 296.38, 297.89, 300.31, 299.08, 300.21, 315.43, 314.69, 308.65, 296.73, 314.6, 328.77, 335.04, 338.23, 324.82, 332.75, 334.92, 353.39, 353.96, 351.95, 374.49, 383.45, 394.14, 474.99, 468.11, 473.32, 484.03, 502.3, 505.95, 484.1, 509.58, 485.58, 527.34, 511.9, 481.07, 443.29, 451.96, 476.2, 471.91, 478.22, 466.83, 492.96, 504.16, 494.78, 504.22, 539.91, 498.87, 476.79, 465.7, 488.14, 517.77, 527.42, 528, 521.31, 500.27, 524.62, 561.35, 567.36, 595.94, 589.95, 576.47, 573.25, 567.16, 589.34, 554.08, 559.14, 574.32, 623.77, 620.35, 585.25, 599.81, 604.63, 615.86, 612.77, 647.49, 689.18, 714.52, 736.67, 683.55, 668.2, 625.66, 607.6, 596.25, 576.74, 504.73, 543.57, 501.48, 547.27, 597.02, 592.49, 640.34, 627.06, 647.49, 697.71, 682.87, 682.35, 733.63, 719.01, 717.51, 704.28, 712.68, 750.01, 769.3, 785.23, 754.79, 738.7, 752.45, 755.59, 778.38, 743.75, 710.56, 705.3, 716.92, 738.36, 648.35, 621.71, 609.46, 594.25, 647.95, 673.42, 644.23, 658.77, 663.29, 650.41, 653.06, 620.25, 658.76, 716.5, 661.46, 639.77, 655.66, 648.18, 644.86, 613.71, 593.66, 525.72, 574.46, 629.86, 688.55, 675.03, 608.75, 609.63, 614.23, 610.26, 632.51, 593, 566.98, 577.22, 550.25, 582.9, 669.21, 646.01, 595.19, 556.71, 592.1, 589.85, 549.9, 578.02, 616.77, 648.03, 665.75, 751.66, 728.08, 718.67, 709.33, 642.62, 614.99, 610.15, 641.69, 560.84, 628.96, 625.7, 687.34, 712.46, 736.89, 703.13],
    daily: [736.89, 736.89, 729.11, 722.07, 705.19, 703.13, 703.13],
  },
  {
    symbol: "PLTR",
    ticker: "PLTR",
    company: "Palantir",
    layer: "platform",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 210.54,
    asOf: "2026-12-31",
    dailyChange: -1.12,
    weekChange: 1.14,
    monthChange: 25.03,
    ytdChange: 18.45,
    high52w: 212.92,
    low52w: 107.27,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/PLTR/history/",
    realizedVol: 54.8,
    sparkline: [16.01, 13.53, 12.71, 12.94, 13.13, 11.02, 11.47, 10.96, 11.39, 12.82, 12.97, 13.83, 12.7, 12.42, 11.96, 10.4, 9.48, 8.34, 8.08, 8.85, 8.94, 8.26, 8.24, 10.19, 9.27, 10.17, 9.04, 9.84, 10.35, 11.45, 9.91, 8.51, 7.94, 7.4, 7.79, 7.78, 7.4, 8.13, 8.15, 7.53, 8.29, 8.64, 7.93, 8.41, 7.39, 7.28, 7.66, 7.11, 6.9, 6.29, 6.42, 6.4, 6.96, 7.02, 7.55, 8.41, 7.51, 9.2, 8.09, 8.33, 7.35, 7.88, 8.2, 8.45, 8.09, 8.81, 8.18, 7.75, 7.41, 9.5, 11.71, 13.65, 14.52, 15.02, 16.3, 14.03, 15.33, 15.34, 16.4, 16.43, 17.81, 18.2, 15.41, 14.4, 14.53, 15.18, 15.13, 15.33, 14.13, 16, 16.61, 17.36, 16.11, 15.07, 18.89, 19.67, 20.49, 19.2, 20.27, 17.77, 18.2, 17.41, 17.17, 15.98, 16.76, 16.78, 16.35, 17.02, 24.38, 24.44, 22.97, 24.93, 26.04, 23.49, 24.18, 23.01, 22.96, 22.67, 20.47, 22.52, 23.33, 20.6, 21.76, 21.01, 21.68, 23.31, 23.57, 23.84, 25.33, 27.23, 28.07, 28.58, 27.18, 24.74, 30.01, 32.08, 31.78, 31.48, 30.33, 35.59, 37.2, 36.84, 40.01, 43.51, 42.97, 44.86, 41.92, 58.39, 65.77, 64.35, 67.08, 76.34, 76.07, 80.55, 79.08, 79.89, 67.26, 71.77, 78.98, 82.49, 110.85, 119.16, 101.35, 84.92, 84.91, 86.24, 90.96, 85.85, 74.01, 88.55, 93.78, 112.78, 124.28, 117.3, 129.52, 123.31, 131.78, 127.72, 137.4, 137.3, 130.74, 134.36, 142.1, 153.52, 158.8, 154.27, 186.96, 177.17, 158.74, 156.71, 153.11, 171.43, 182.39, 177.57, 173.07, 175.44, 178.15, 184.63, 200.47, 177.93, 174.01, 154.85, 168.45, 181.76, 183.57, 193.38, 188.71, 167.86, 177.49, 170.96, 169.6, 146.59, 135.9, 131.41, 135.24, 137.19, 157.16, 150.95, 150.68, 143.06, 148.46, 128.06, 146.39, 143.09, 144.07, 137.8, 133.99, 136.88, 156.54, 135.53, 127.99, 128.47, 112.93, 129.3, 126.79, 132.38, 122.92, 123.06, 172.01, 174.04, 179.94, 186.29, 174.33, 167.23, 177.64, 189.67, 188.75, 209.05, 186.03, 196.75, 184.11, 160.38, 167.99, 143.49, 172.17, 177.92, 179.83, 204.26, 208.16, 210.54],
    daily: [208.16, 208.16, 206.82, 208.53, 212.92, 210.54, 210.54],
  },
  {
    symbol: "NOW",
    ticker: "NOW",
    company: "ServiceNow",
    layer: "platform",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 81.63,
    asOf: "2026-12-31",
    dailyChange: 0.75,
    weekChange: 1.71,
    monthChange: -9.98,
    ytdChange: -46.71,
    high52w: 158.96,
    low52w: 75.55,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/NOW/history/",
    realizedVol: 38.87,
    sparkline: [106.2, 101.55, 112.22, 115.5, 116.74, 111.2, 116.05, 109.41, 102.43, 115.98, 112.37, 109.74, 103.12, 101.47, 94.28, 95.62, 91.348, 90.53, 86.606, 95.258, 98.496, 94.63, 88.758, 100.82, 96.872, 98.83, 87.124, 89.354, 89.332, 98.97, 101.3, 95.252, 88.938, 86.902, 94.006, 85.16, 75.408, 75.522, 80.242, 68.352, 72.134, 84.08, 72.35, 81.982, 79.876, 81.442, 82.574, 78.716, 78.874, 76.372, 77.654, 73.306, 82.978, 88.366, 91.772, 94.444, 91.672, 87.802, 85.118, 88.796, 83.016, 88.2, 86.58, 92.944, 94.626, 92.606, 94.662, 91.884, 86.96, 91.04, 102.06, 107.49, 109.64, 106.81, 113.1, 108.6, 112.39, 110.6, 116.08, 116.4, 113.91, 110.33, 111.49, 108.3, 112.73, 118.18, 120.01, 115.92, 110.82, 111.79, 112.14, 109.93, 108.5, 110.8, 121.35, 126.95, 130.87, 134.78, 138.16, 139.82, 139.65, 139.51, 141.3, 135.23, 145.84, 149.82, 153.89, 156.26, 162.59, 153, 154.19, 154.73, 151.54, 148.78, 154.83, 152.48, 156.7, 153.74, 142.78, 144.71, 143.33, 145.96, 153.01, 147.7, 131.39, 139.76, 145.72, 149.87, 157.33, 161.29, 151.7, 150.24, 165.52, 158.13, 162.22, 165.51, 165.65, 171, 165.01, 175.79, 187.47, 176.36, 183.54, 187.72, 184.35, 190.17, 188.68, 201.62, 202.28, 212.12, 209.89, 224.87, 224.22, 218.25, 216.29, 214.75, 204.91, 214.3, 225, 203.68, 201.66, 197.33, 187.68, 185.95, 170.13, 168.87, 165.55, 159.55, 144.33, 157.13, 154.43, 189.05, 195.47, 196.01, 208.04, 200.87, 202.22, 206.04, 197.73, 194.28, 204.48, 208.94, 187.76, 192.68, 193.76, 182.87, 174.5, 173.45, 177.35, 183.49, 182.76, 185.79, 192.23, 187.2, 182.47, 177.74, 180.72, 186.03, 183.86, 172.37, 170.09, 162.69, 162.48, 170.87, 173.01, 155.31, 153.89, 147.45, 141.8, 127.31, 133.11, 117.01, 100.74, 107.08, 104.27, 108.01, 124.34, 113.62, 110.38, 99.41, 102, 83, 96.66, 90.17, 91.16, 91.18, 95.07, 102.13, 124.37, 112.45, 102.15, 95.04, 98.34, 106.32, 107.71, 103.24, 98.78, 111.23, 124.88, 124, 128.48, 144.71, 141.26, 132.53, 135.47, 135.62, 134.38, 140.86, 141.97, 158.96, 105.12, 101.97, 102.25, 87.61, 92.8, 84.46, 75.55, 79.49, 80.26, 81.63],
    daily: [80.26, 80.26, 79.62, 80.25, 81.02, 81.63, 81.63],
  },
  {
    symbol: "BABA",
    ticker: "BABA",
    company: "Alibaba (ADR)",
    layer: "platform",
    country: "China",
    flag: "🇨🇳",
    listingCurrency: "USD",
    value: 82.19,
    asOf: "2026-12-31",
    dailyChange: 0.75,
    weekChange: -3.63,
    monthChange: -6.63,
    ytdChange: -43.93,
    high52w: 177.18,
    low52w: 81.08,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/BABA/history/",
    realizedVol: 32.3,
    sparkline: [131.57, 123.23, 115.23, 122.22, 122.25, 118.99, 107.94, 100.6, 86.71, 108.3, 112.99, 110.2, 103.53, 95.49, 86.49, 97.09, 90.05, 87.99, 86.79, 93.41, 93.21, 109.84, 102.24, 117.62, 116, 120.9, 102.44, 100.61, 89.37, 92.56, 94.77, 89.63, 98, 91.8, 92.14, 86.43, 78.8, 79.99, 81.24, 73.02, 72.18, 63.74, 69.81, 70.77, 80.48, 75.5, 90.06, 91.34, 86.79, 85.65, 88.09, 107.4, 117.01, 119.86, 118.38, 106.33, 103.65, 100.01, 89, 89.7, 82.96, 81.67, 86.9, 102.18, 102.74, 94.55, 89.13, 84.69, 83.22, 85.34, 83.98, 80.97, 84.27, 85.5, 92.1, 84.92, 83.35, 90.55, 94.56, 92.17, 100.55, 96.9, 95.72, 88.03, 89.82, 95.01, 90.05, 87.07, 88.3, 86.74, 86.06, 84.02, 79.94, 82.82, 85.31, 82.75, 77.6, 78.49, 73.99, 72.14, 74.51, 75.28, 77.51, 73.01, 71.84, 69.42, 74.01, 71.85, 72.02, 73.91, 75.96, 74.62, 73.55, 73.42, 72.13, 72.36, 71.66, 71.29, 69.07, 75.55, 81.33, 80.04, 88.54, 81.26, 78.34, 78.41, 73.35, 73.67, 72, 74.52, 79.65, 75.27, 76.53, 77.45, 79.99, 83.18, 85.41, 83.34, 81.18, 84.69, 88.29, 107.33, 114.53, 110.14, 102.43, 97.42, 97.58, 94.19, 88.59, 83.13, 87.37, 85.93, 87.82, 82.28, 85.06, 85.54, 80.53, 85.12, 89.14, 98.84, 103.51, 124.73, 143.75, 132.51, 140.62, 141.1, 135.14, 132.43, 116.54, 107.73, 108.87, 120.28, 125.76, 125.33, 123.46, 120.73, 113.84, 119.38, 112.87, 113.01, 114.08, 108.7, 106.72, 120.23, 120.03, 117.07, 120.36, 121.26, 122.94, 135, 135.58, 155.06, 162.81, 171.91, 188.03, 159.01, 167.05, 174.7, 170.43, 166.34, 153.8, 152.93, 157.3, 158.32, 155.68, 149.79, 152.24, 155.74, 150.96, 165.4, 173.23, 169.56, 162.51, 155.73, 154.45, 144.11, 130.79, 135.21, 122.41, 122.69, 122.05, 127.33, 141.01, 135.82, 131.5, 140.06, 132.59, 130, 124.22, 121.06, 112.82, 107.1, 94.81, 96.14, 112.33, 114.97, 112.14, 122.25, 128.41, 123.81, 119.34, 118.9, 113.24, 109.3, 113.24, 109.74, 105.85, 111.37, 109.11, 99.64, 98.04, 109.45, 94.38, 81.08, 89.68, 85.38, 87.22, 83.64, 85.29, 82.19],
    daily: [85.29, 85.29, 83.26, 81.68, 81.58, 82.19, 82.19],
  },
  {
    symbol: "NVDA",
    ticker: "NVDA",
    company: "NVIDIA",
    layer: "silicon",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 134.85,
    asOf: "2026-12-31",
    dailyChange: -1.33,
    weekChange: -4.92,
    monthChange: -11.6,
    ytdChange: -27.69,
    high52w: 239.24,
    low52w: 119.22,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/NVDA/history/",
    realizedVol: 110.98,
    sparkline: [26.942, 23.374, 22.84, 24.319, 23.949, 23.642, 24.157, 22.936, 22.1, 26.453, 27.692, 26.712, 23.119, 21.258, 19.515, 18.547, 18.675, 17.706, 16.694, 18.811, 18.72, 16.974, 15.88, 17.126, 14.523, 15.838, 15.762, 17.319, 18.163, 18.989, 18.709, 17.849, 16.26, 13.647, 14.387, 13.198, 12.516, 12.139, 12.076, 11.227, 12.466, 13.834, 14.156, 16.327, 15.409, 16.27, 16.876, 17.001, 16.571, 15.206, 14.614, 14.859, 16.899, 17.839, 20.365, 21.1, 21.265, 21.388, 23.286, 23.89, 22.965, 25.725, 26.779, 27.777, 27.037, 26.758, 27.119, 27.749, 28.68, 28.34, 31.264, 38.946, 39.327, 38.77, 42.692, 42.209, 42.302, 42.503, 45.469, 44.309, 46.75, 44.68, 40.855, 43.299, 46.018, 48.509, 45.572, 43.9, 41.61, 43.499, 45.762, 45.461, 41.387, 40.5, 45.005, 48.335, 49.298, 47.776, 46.765, 47.506, 48.89, 48.83, 49.522, 49.097, 54.71, 59.491, 61.031, 66.16, 72.133, 72.613, 78.817, 82.279, 87.528, 87.837, 94.289, 90.356, 88.008, 88.186, 76.2, 87.735, 88.789, 89.878, 92.479, 106.47, 109.63, 120.89, 131.88, 126.57, 123.54, 125.83, 129.24, 117.93, 113.06, 107.27, 104.75, 124.58, 129.37, 119.37, 102.83, 119.1, 116, 121.4, 124.92, 134.8, 138, 141.54, 135.4, 147.63, 141.98, 141.95, 138.25, 142.44, 134.25, 134.7, 137.01, 144.47, 135.91, 137.71, 142.62, 120.07, 129.84, 138.85, 134.43, 124.92, 112.69, 121.67, 117.7, 109.67, 94.31, 110.93, 101.49, 111.01, 114.5, 116.65, 135.4, 131.29, 135.13, 141.72, 141.97, 143.85, 157.75, 159.34, 164.92, 172.41, 173.5, 173.72, 182.7, 180.45, 177.99, 174.18, 167.02, 177.82, 176.67, 178.19, 187.62, 183.16, 183.22, 186.26, 202.49, 188.15, 190.17, 178.88, 177, 182.41, 175.02, 180.99, 190.53, 188.85, 184.86, 186.23, 187.67, 191.13, 185.41, 182.81, 189.82, 177.19, 177.82, 180.25, 172.7, 167.52, 177.39, 188.63, 201.68, 208.27, 198.45, 215.2, 225.32, 215.33, 211.14, 205.1, 205.19, 210.69, 192.53, 194.83, 210.96, 202.81, 206.84, 200.75, 223.96, 225.16, 214.72, 217.55, 230.36, 218.29, 222.27, 225.07, 233.95, 229.28, 214.13, 210.96, 204.64, 186.64, 162.85, 125.53, 150.49, 138.81, 127.53, 141.22, 141.83, 134.85],
    daily: [141.83, 141.83, 141.85, 140.11, 136.67, 134.85, 134.85],
  },
  {
    symbol: "AVGO",
    ticker: "AVGO",
    company: "Broadcom",
    layer: "silicon",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 386.85,
    asOf: "2026-12-31",
    dailyChange: -1.74,
    weekChange: -2.89,
    monthChange: 19.29,
    ytdChange: 11.77,
    high52w: 481.57,
    low52w: 291.53,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/AVGO/history/",
    realizedVol: 66.37,
    sparkline: [59.637, 53.323, 56.01, 59.016, 57.342, 57.999, 58.801, 59.599, 57.785, 61.041, 62.887, 62.698, 58.7, 57.385, 58.695, 55.439, 58.01, 58.824, 54.319, 58.328, 56.332, 54.127, 49.865, 50.909, 47.784, 49.869, 49.446, 51.252, 53.548, 55.144, 55.823, 54.843, 52.086, 50.022, 52.24, 50.25, 46.868, 44.401, 46.048, 42.71, 44.973, 47.29, 46.53, 51.809, 51.516, 52.991, 54.08, 54.472, 55.591, 55.243, 55.913, 58.843, 57.9, 57.078, 59.099, 59.762, 59.325, 59.559, 57.775, 63.276, 61.483, 63.097, 63.617, 64.154, 62.264, 61.954, 63.29, 62.65, 63.012, 63.115, 68.225, 81.273, 81.2, 80.462, 86.811, 82.215, 86.743, 84.675, 88.858, 89.675, 89.979, 88.165, 82.976, 82.584, 85.182, 87.252, 85.755, 85.168, 82.908, 83.058, 84.526, 88.318, 85.363, 83.836, 88.268, 95.752, 97.773, 97.887, 93, 94.43, 112.97, 112.2, 111.62, 104.93, 110.77, 121.12, 120.49, 122.43, 128.34, 124.55, 129.64, 139.92, 130.87, 123.55, 135.35, 132.54, 133.94, 134.41, 120.47, 134.41, 127.81, 133.28, 139.53, 140.78, 132.85, 140.66, 173.5, 165.86, 160.55, 170.33, 170.07, 157.35, 151.63, 143.82, 148.26, 165.72, 166.36, 162.82, 137, 167.69, 171.1, 172.69, 176.64, 181.48, 179.89, 173, 168.92, 183.64, 164.84, 164.23, 162.08, 179.53, 224.8, 220.79, 241.75, 232.55, 224.31, 237.44, 244.7, 221.27, 224.87, 233.04, 218.66, 199.43, 194.96, 195.54, 191.66, 169.12, 146.29, 181.94, 170.99, 192.31, 203.64, 208.2, 228.61, 228.72, 242.07, 246.93, 248.7, 249.99, 269.35, 275.18, 274.38, 283.34, 290.18, 288.64, 304.97, 306.34, 294, 297.39, 334.89, 359.87, 344.94, 334.53, 338.37, 324.63, 349.33, 354.13, 369.63, 349.43, 342.46, 340.2, 402.96, 390.24, 359.93, 340.36, 352.13, 347.62, 344.97, 351.71, 320.05, 331.3, 332.92, 325.17, 332.65, 319.55, 330.48, 322.16, 310.51, 300.68, 314.55, 371.55, 406.54, 422.76, 421.28, 430, 425.19, 414.14, 446.77, 385.73, 382.07, 411.35, 365.02, 360.45, 399.97, 370.83, 381.92, 389.28, 427.76, 392.99, 368.45, 368.79, 357.9, 361.99, 357.61, 352.81, 355.14, 361.54, 328.75, 321.68, 326.08, 293.69, 347.01, 304.41, 312.34, 317.18, 350.8, 391.05, 398.38, 386.85],
    daily: [398.38, 398.38, 404.12, 397.98, 393.69, 386.85, 386.85],
  },
  {
    symbol: "AMD",
    ticker: "AMD",
    company: "AMD",
    layer: "silicon",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 466.37,
    asOf: "2026-12-31",
    dailyChange: -1.41,
    weekChange: -3.06,
    monthChange: 9.02,
    ytdChange: 117.77,
    high52w: 649.42,
    low52w: 190.95,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/AMD/history/",
    realizedVol: 93.43,
    sparkline: [136.88, 118.81, 105.24, 123.6, 113.18, 113.83, 121.06, 108.41, 104.29, 113.46, 119.67, 108.19, 101, 93.06, 88.14, 85.52, 95.34, 95.12, 93.5, 102.26, 106.3, 94.82, 81.57, 87.08, 73.67, 79.35, 81.11, 88.1, 94.47, 102.31, 100.83, 95.95, 91.18, 80.24, 85.45, 76.51, 67.96, 63.36, 58.44, 55.94, 58.82, 62.01, 62.19, 72.37, 73.57, 75.14, 74.98, 68.59, 65.41, 64.52, 64.77, 63.96, 71, 70.07, 75.4, 86.09, 81.48, 78.5, 78.09, 81.52, 82.67, 97.84, 97.95, 98.01, 92.47, 91.75, 88.43, 89.37, 89.84, 95.26, 105.82, 127.03, 117.86, 124.92, 120.08, 110.01, 113.91, 113.17, 115.94, 110.95, 112.96, 115.82, 107.57, 105.45, 102.25, 109.45, 106.09, 101.49, 96.2, 102.82, 107.24, 105.09, 101.81, 96.43, 112.25, 118.59, 120.62, 122.31, 121.39, 128.92, 139.15, 139.6, 147.41, 138.58, 146.56, 174.23, 177.25, 177.66, 172.48, 173.87, 176.52, 202.64, 207.39, 191.06, 179.65, 180.49, 170.42, 163.28, 146.64, 157.4, 150.6, 151.92, 164.47, 166.36, 166.9, 167.87, 159.63, 161.23, 162.21, 171.9, 181.61, 151.58, 139.99, 132.5, 134.27, 148.56, 154.98, 148.56, 134.35, 152.31, 155.95, 164.35, 170.9, 167.89, 155.97, 156.23, 141.86, 147.95, 134.9, 138.35, 137.18, 138.59, 126.91, 119.21, 125.19, 125.37, 116.04, 121.46, 122.84, 115.95, 107.56, 113.1, 110.84, 99.86, 100.31, 100.97, 106.44, 103.22, 85.76, 93.4, 87.5, 96.65, 98.8, 102.84, 117.17, 110.31, 110.73, 116.19, 116.16, 128.24, 143.81, 137.91, 146.42, 156.99, 166.47, 171.7, 172.76, 177.51, 167.76, 162.63, 151.14, 158.57, 157.39, 159.46, 164.67, 214.9, 233.08, 252.92, 256.12, 233.54, 246.81, 203.78, 217.53, 217.97, 210.78, 213.43, 214.99, 223.47, 203.17, 231.83, 259.68, 236.73, 208.44, 207.32, 200.15, 200.21, 192.43, 193.39, 201.33, 201.99, 217.5, 245.04, 278.39, 347.81, 360.54, 455.19, 424.1, 467.51, 516.1, 466.38, 511.57, 537.37, 521.58, 517.82, 557.89, 495.76, 521.95, 476.15, 483.36, 514.39, 473.25, 465.58, 477.57, 516.13, 559.82, 630.63, 633.91, 608.1, 528.75, 516.79, 504.8, 449.04, 534.06, 424.39, 424.54, 451.14, 420.28, 512.84, 481.1, 466.37],
    daily: [481.1, 481.1, 484.13, 476.95, 473.05, 466.37, 466.37],
  },
  {
    symbol: "TSM",
    ticker: "TSM",
    company: "TSMC (ADR)",
    layer: "silicon",
    country: "Taiwan",
    flag: "🇹🇼",
    listingCurrency: "USD",
    value: 339.09,
    asOf: "2026-12-31",
    dailyChange: -0.67,
    weekChange: -2.59,
    monthChange: -7.19,
    ytdChange: 11.58,
    high52w: 485.8,
    low52w: 316.5,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/TSM/history/",
    realizedVol: 67.03,
    sparkline: [140.66, 124.53, 117.61, 121.02, 121.01, 119.31, 111.23, 105.06, 101.41, 106.72, 106.73, 102.79, 99.29, 98.36, 95.68, 92.93, 91.63, 90.96, 90.78, 93.77, 93.77, 88.68, 85, 85.92, 77, 81.51, 85.63, 86.32, 88.48, 89.77, 90.86, 87.2, 84.74, 80.9, 81.53, 77.89, 73.87, 68.56, 69.75, 63.92, 63.75, 62.01, 62.48, 73.83, 82.27, 81.4, 81.5, 80.69, 76.3, 74.89, 74.49, 78.07, 86.8, 91.03, 93.3, 94.66, 95.37, 90.1, 88.11, 89.79, 87.25, 89.47, 92.79, 93.02, 90.24, 87.2, 85.37, 84.3, 84.97, 83.43, 92.58, 103.21, 98.94, 102.8, 104.57, 101.91, 100.92, 100.23, 105.14, 97.25, 100.86, 96.16, 91.99, 91.1, 93.1, 93.19, 89.64, 89.25, 85.64, 86.9, 89.29, 90.46, 91.31, 85.99, 91.79, 97.44, 99.58, 97.83, 98.55, 100.35, 102.54, 103.15, 104, 99.61, 101.24, 114.2, 117.26, 115.75, 133.11, 126.69, 129.53, 133.9, 146.37, 136.98, 140.54, 136.05, 141.36, 142.52, 127.7, 138.3, 141.56, 149.26, 151.68, 160, 151.04, 164.39, 172.51, 173.96, 173.81, 183.99, 187.35, 165.77, 161.94, 149.86, 167.12, 174.54, 171.28, 171.7, 156.82, 172.5, 174.08, 177.97, 181.16, 190.81, 200.78, 203.44, 192.95, 201.2, 186.01, 190.08, 184.66, 203.02, 200.99, 197.21, 201.63, 208.61, 208.37, 211.5, 221.88, 209.32, 206.12, 203.9, 198.24, 180.53, 177.1, 174.09, 176.73, 165.25, 146.8, 157.08, 151.74, 165.1, 179.28, 176.52, 194.22, 191.98, 193.32, 205.18, 211.1, 209.51, 228.57, 234.8, 230.4, 240.4, 245.6, 235.21, 241.83, 238.88, 232.99, 230.87, 243.41, 259.33, 264.87, 273.36, 292.19, 280.66, 295.08, 294.96, 300.43, 286.5, 284.82, 275.06, 291.51, 294.72, 292.04, 288.95, 302.84, 319.61, 323.63, 342.4, 334.87, 330.56, 348.85, 366.36, 370.54, 374.58, 338.89, 338.31, 329.24, 326.74, 339.04, 370.6, 370.5, 402.46, 397.67, 411.68, 404.35, 404.52, 418.45, 415.17, 423.93, 462.12, 432.35, 434.16, 434.11, 398.37, 403.41, 404.25, 420.04, 426.35, 418.95, 417.52, 428.91, 433.24, 434.67, 450.61, 472.78, 453.31, 412.61, 418.51, 406.13, 375.44, 398.73, 318.71, 353.34, 358.41, 330.97, 355.06, 348.11, 339.09],
    daily: [348.11, 348.11, 348.03, 342.59, 341.38, 339.09, 339.09],
  },
  {
    symbol: "ASML",
    ticker: "ASML",
    company: "ASML (Nasdaq)",
    layer: "silicon",
    country: "Netherlands",
    flag: "🇳🇱",
    listingCurrency: "USD",
    value: 1354.29,
    asOf: "2026-12-31",
    dailyChange: -0.98,
    weekChange: 0.73,
    monthChange: 2.9,
    ytdChange: 26.59,
    high52w: 1989.44,
    low52w: 1163.78,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/ASML/history/",
    realizedVol: 55.3,
    sparkline: [744.53, 694.73, 644.97, 652.81, 628.24, 647.83, 667.12, 594.32, 585.85, 679.86, 687.36, 667.73, 610.93, 597.87, 607.61, 563.77, 551, 548.32, 532.84, 583.38, 563.65, 521.53, 473.35, 515.26, 449.83, 452.95, 475.63, 534.26, 574.44, 577.31, 575.96, 545.26, 509.94, 467.19, 501, 467.25, 436.14, 415.35, 434.26, 379.13, 462.23, 489.18, 468.76, 576.44, 593.16, 591.84, 605.71, 597.7, 574.32, 551.37, 546.4, 595.85, 659.69, 648.85, 667.39, 679.62, 656.35, 651.93, 618.38, 637.38, 601.21, 633.69, 647.53, 680.71, 657.12, 666.2, 634.47, 636.86, 650.32, 647.51, 694, 735.93, 724.65, 715.86, 721.88, 697.89, 724.75, 696.74, 754.02, 693.36, 718.37, 678.04, 661.78, 655.33, 651.01, 662.52, 627.86, 596.66, 587.1, 588.66, 597.36, 599.75, 580.1, 590, 642.41, 661.28, 686.09, 691.18, 692.2, 696.43, 752.96, 752.53, 756.92, 703.34, 713.22, 757.83, 867.75, 890.66, 949.6, 928.94, 933.25, 990.94, 994.33, 940.21, 979.96, 970.47, 979.55, 961.84, 859.54, 918.97, 901.63, 930.29, 924.97, 956.22, 960.35, 1028.42, 1027.9, 1036.6, 1022.73, 1074.48, 1085.26, 895.37, 888.39, 809.35, 860.55, 918.66, 907.26, 903.87, 752.79, 816.36, 795.28, 841.54, 833, 840.69, 723.26, 711.7, 674.73, 669.47, 658.63, 672.88, 686.61, 708.98, 718.58, 705.68, 713.59, 714.36, 739.01, 756.33, 732.25, 739.31, 727.7, 751.55, 737.21, 709.08, 732.22, 714, 716.22, 674.58, 605.55, 668.81, 640.16, 677.27, 690.33, 706.21, 748.1, 732.49, 736.77, 753.02, 761, 756.53, 795.95, 794.5, 801.93, 734.58, 711.25, 689.82, 722.32, 742.16, 754.89, 742.62, 781.7, 813.87, 932.15, 951.52, 1032.22, 936.19, 1029.27, 1033.1, 1059.23, 1016.96, 1006.98, 966.57, 1060, 1099.47, 1080.85, 1056.02, 1072.75, 1163.78, 1273.88, 1358.57, 1389.04, 1423, 1413.01, 1406.61, 1469.59, 1450.56, 1292.8, 1345.69, 1317.25, 1302.47, 1317.23, 1478.28, 1459.8, 1457.7, 1427.02, 1592.02, 1501.81, 1632.9, 1612.76, 1641.74, 1863.55, 1929.68, 1794.62, 1769.32, 1797.32, 1747.58, 1757.09, 1629, 1740.99, 1844.08, 1763.76, 1696.16, 1714.88, 1698.3, 1679.92, 1743.94, 1867.31, 1780.34, 1641.52, 1571.8, 1565.9, 1424.75, 1495.16, 1266.22, 1325.82, 1323.35, 1313.11, 1434.43, 1344.54, 1354.29],
    daily: [1344.54, 1344.54, 1402.11, 1375.28, 1367.67, 1354.29, 1354.29],
  },
  {
    symbol: "MU",
    ticker: "MU",
    company: "Micron",
    layer: "silicon",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 680.03,
    asOf: "2026-12-31",
    dailyChange: -2.61,
    weekChange: -10.54,
    monthChange: -1.51,
    ytdChange: 138.26,
    high52w: 1213.56,
    low52w: 312.15,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/MU/history/",
    realizedVol: 106.21,
    sparkline: [97.36, 81.93, 79.27, 81.17, 89.76, 90.8, 90.1, 81.91, 72.82, 79.41, 78.1, 76.18, 72.14, 70.13, 69.41, 68.19, 70.35, 71.92, 68.9, 73.32, 69.94, 62.62, 55.75, 58.44, 53.65, 59.14, 61.53, 61.29, 61.86, 62.46, 65.04, 60.51, 57.63, 56.33, 57.44, 52.85, 50.1, 50.1, 52.91, 52.72, 56.05, 54.04, 56.16, 62.52, 58.58, 58.41, 54.68, 54.87, 52.07, 50.2, 49.98, 56.77, 56.93, 58.46, 63.87, 62.41, 59.82, 59.01, 58.18, 56.78, 54.93, 56.66, 61.16, 60.34, 58.56, 62.63, 61.13, 64.36, 61.23, 60.92, 68.17, 73.93, 69.17, 65.43, 67.66, 65.28, 63.11, 60.65, 64.08, 65.65, 71.2, 69.91, 64.37, 63.59, 63.72, 70.39, 70.18, 69.88, 68.88, 68.03, 69.96, 69.21, 67.22, 65.65, 72.58, 75.36, 77.56, 76.87, 75.93, 74.96, 81.41, 86.49, 85.34, 83.45, 82.39, 87.51, 88.05, 86.48, 85.56, 79.5, 86, 95.15, 97.62, 93.25, 110.21, 117.89, 123.58, 122.52, 106.77, 114.84, 114.7, 121.24, 125.29, 129.49, 125, 130.94, 141.36, 139.54, 131.53, 131.6, 133.55, 114.26, 109.41, 92.7, 93.08, 107.99, 102.85, 96.24, 86.38, 91.22, 90.9, 107.5, 102.25, 106.92, 111.15, 107.91, 99.73, 111.9, 96.34, 102.64, 97.95, 101.17, 102.5, 90.12, 88.63, 89.87, 99.34, 105.75, 103.19, 91.24, 92.3, 99.52, 98.84, 93.63, 92.96, 100.79, 94.72, 88.44, 64.72, 69.55, 68.8, 79.78, 80.72, 85.86, 98, 93.37, 94.46, 108.56, 115.6, 123.6, 124.76, 122.29, 124.53, 114.39, 111.26, 104.88, 118.89, 120.87, 117.68, 119.01, 131.37, 157.23, 162.73, 157.27, 187.83, 181.6, 202.38, 219.02, 223.77, 237.92, 246.83, 207.37, 236.48, 237.22, 241.14, 265.92, 284.79, 315.42, 345.09, 362.75, 399.65, 414.88, 394.69, 411.66, 428.17, 412.37, 370.3, 426.13, 422.9, 357.22, 366.24, 420.59, 455.07, 496.72, 542.21, 746.81, 724.66, 751, 971, 864.01, 981.61, 1133.99, 1132.33, 975.56, 979.3, 848.95, 920.95, 823.03, 877.57, 971.66, 966.78, 932.86, 1016.59, 975.26, 1015.8, 1082.28, 1074.89, 1029, 878.84, 877.55, 884.74, 690, 778.31, 594.51, 646.95, 727.08, 756.75, 806.37, 760.19, 680.03],
    daily: [760.19, 760.19, 746.26, 712.35, 698.22, 680.03, 680.03],
  },
  {
    symbol: "ARM",
    ticker: "ARM",
    company: "Arm Holdings",
    layer: "silicon",
    country: "United Kingdom",
    flag: "🇬🇧",
    listingCurrency: "USD",
    value: 171.56,
    asOf: "2026-12-31",
    dailyChange: -2.19,
    weekChange: -7.16,
    monthChange: 0.14,
    ytdChange: 56.95,
    high52w: 439.46,
    low52w: 104.55,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/ARM/history/",
    realizedVol: 98.96,
    sparkline: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 60.75, 51.32, 53.52, 54.08, 50.78, 47.87, 49.09, 53.49, 52.27, 54.99, 63.88, 63.9, 67.23, 71.03, 72.29, 75.145, 67.05, 70, 78.58, 71.17, 71, 115.21, 128.34, 133.34, 141.62, 131.48, 126.97, 134.15, 124.99, 124.82, 126.33, 87.19, 101.95, 101.7, 108.84, 110.35, 114.64, 120.52, 136.57, 157.89, 160.3, 163.62, 181.19, 181.18, 163.4, 149, 113.45, 117, 130.3, 135.63, 132.88, 117.29, 147.37, 138.9, 145.58, 140.55, 151.46, 153.03, 143.75, 141.48, 147.48, 128.73, 135.99, 134.29, 140.89, 151.91, 132.15, 129.2, 141.08, 140.49, 149.26, 162.52, 159.55, 162.51, 159.54, 144.84, 131.69, 125.55, 117.94, 119.07, 107.8, 87.71, 103.99, 100.73, 113.34, 123.27, 115.8, 135.96, 127.18, 124.54, 133.11, 135.55, 145.04, 165.46, 155.09, 145.94, 156.74, 163.17, 137.58, 138.5, 138.91, 137.92, 138.31, 138.17, 150.64, 142.91, 139.62, 152.64, 154.81, 165.61, 170.68, 169.82, 152.38, 139.77, 131.57, 135.56, 141.31, 130.89, 114.03, 110.27, 114.73, 111.79, 105.78, 116.07, 105.36, 123.7, 125.28, 125.58, 127.45, 114.38, 115.75, 132.35, 144.13, 149.11, 148.93, 166.73, 234.81, 211.18, 213.27, 209.16, 306.51, 353.29, 342.93, 380.81, 439.46, 334.27, 315.28, 323.39, 267.19, 260.01, 239.69, 282.57, 279.44, 243.32, 239.05, 252.09, 264.79, 275.61, 310.32, 307.49, 266.28, 227.8, 210.33, 205.97, 174.62, 190.53, 152.2, 171.55, 161.39, 156.95, 195.25, 184.79, 171.56],
    daily: [184.79, 184.79, 187.12, 179.79, 175.4, 171.56, 171.56],
  },
  {
    symbol: "MRVL",
    ticker: "MRVL",
    company: "Marvell",
    layer: "silicon",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 155.54,
    asOf: "2026-12-31",
    dailyChange: -1.53,
    weekChange: -3.16,
    monthChange: 7.32,
    ytdChange: 83.03,
    high52w: 316.43,
    low52w: 73.73,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/MRVL/history/",
    realizedVol: 94.17,
    sparkline: [83, 72.55, 66.32, 71.1, 67.99, 67.34, 68.75, 63.41, 63.09, 71.33, 74.37, 71.07, 63.15, 60.97, 58.44, 58.08, 57.75, 57.57, 54.07, 60.82, 58.96, 53.07, 46.04, 48.22, 42.55, 46.99, 48.22, 52.02, 55.68, 56.94, 55.36, 53.14, 50.17, 45.76, 49.74, 46.35, 43.29, 42.91, 42.35, 37.01, 39.54, 41.01, 38.97, 43.35, 44, 42.98, 44.72, 41.5, 38.99, 37.19, 37.04, 36.1, 40.67, 39.48, 44.25, 46.58, 44.55, 44.14, 43.85, 44.04, 38.68, 39.97, 41.07, 43.3, 39.26, 40.29, 39.02, 39.48, 40.97, 40.12, 45.46, 65.51, 60.18, 60.01, 61.12, 57.82, 59.78, 59.15, 63.45, 63.41, 64.91, 62.69, 57.09, 57.59, 53.5, 57.95, 55.74, 54.49, 52.3, 54.13, 54.53, 52.62, 49.47, 47.26, 51.36, 54.62, 55.58, 56.03, 52.8, 52.88, 59.59, 60.25, 60.31, 59.92, 65.68, 71.08, 68.04, 67.53, 68.83, 66.29, 67.58, 77.61, 75.42, 66.87, 66.54, 70.88, 72.65, 70.16, 62.13, 69.62, 68.51, 68.47, 71.92, 76.68, 68.81, 67.99, 73.27, 71.89, 69.9, 72.08, 73.59, 66.51, 65.72, 59.25, 60.56, 69.32, 71.84, 76.24, 66.2, 74.48, 73.87, 70.99, 73.41, 74.01, 79.85, 81.61, 84.77, 93.8, 87.83, 92.51, 92.69, 113.51, 120.77, 111.9, 113.62, 118.18, 114.32, 124.76, 124.02, 112.86, 110.62, 106.51, 103.81, 91.82, 70.84, 68.74, 70.39, 62.04, 49.43, 53.39, 51.7, 58.92, 62.33, 59.65, 63.76, 60.69, 60.19, 68.35, 67.19, 73.51, 77.16, 75.18, 72.71, 74.65, 74.21, 74.45, 77.34, 76.19, 73, 62.87, 63.33, 67.35, 74.26, 83.17, 86.22, 85.61, 87.95, 84.13, 93.74, 90.92, 86.45, 77.45, 89.4, 98.91, 84.43, 84.09, 86.34, 89.39, 83.22, 80.46, 80.23, 78.92, 80.28, 78.61, 79.48, 81.69, 89.57, 87.86, 87.91, 94.88, 107.11, 128.49, 139.69, 164.31, 164.95, 170.13, 176.89, 196.33, 205, 263.47, 279.7, 310.58, 266.77, 245.29, 235.81, 188.68, 194.23, 187.56, 218.72, 222.02, 237.04, 216.62, 223.55, 236.1, 244.25, 261.94, 272.29, 275.28, 227.83, 228.51, 196.4, 141.2, 156.76, 122.28, 140.54, 151.91, 148.86, 175.2, 160.61, 155.54],
    daily: [160.61, 160.61, 161.91, 159.62, 157.96, 155.54, 155.54],
  },
  {
    symbol: "8035.T",
    ticker: "8035",
    company: "Tokyo Electron",
    layer: "silicon",
    country: "Japan",
    flag: "🇯🇵",
    listingCurrency: "JPY",
    value: 49.9951,
    asOf: "2026-12-30",
    dailyChange: -1.11,
    weekChange: 0.23,
    monthChange: -8.55,
    ytdChange: 13.63,
    high52w: 96.9083,
    low52w: 46.5838,
    range52wAsOf: "2026-12-30",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/8035.T/history/",
    realizedVol: 74.87,
    sparkline: [38.1009, 33.6336, 30.6135, 32.4991, 32.9579, 32.9718, 32.6495, 31.5165, 30.2866, 32.8365, 34.5959, 33.7725, 29.7726, 28.4675, 28.804, 28.8072, 28.3025, 29.5466, 30.4514, 31.0231, 30.7681, 27.6054, 24.1855, 23.1039, 20.9447, 21.3617, 20.6476, 22.0086, 22.8229, 24.5612, 23.2692, 22.8776, 22.3926, 20.2454, 19.8949, 19.0237, 18.6674, 16.4785, 17.8481, 16.5928, 17.0422, 17.7657, 17.0493, 20.8701, 21.171, 22.1352, 23.0559, 22.3013, 21.188, 19.7446, 19.501, 20.5891, 23.2713, 23.0843, 23.359, 24.5962, 24.4679, 22.9674, 23.6553, 22.9838, 23.4759, 24.2737, 25.4715, 24.0839, 23.392, 23.2702, 23.2694, 23.1611, 22.8765, 24.3795, 26.735, 28.0466, 27.7842, 27.2355, 29.0872, 27.6515, 28.4017, 28.0721, 29.245, 27.5982, 30.1158, 29.5867, 28.4567, 28.2814, 28.0145, 29.4694, 28.6701, 29.6918, 27.6476, 27.3743, 26.1883, 28.3196, 26.8154, 26.083, 27.9728, 29.323, 32.0029, 32.0847, 32.2299, 30.8294, 34.2566, 35.0602, 35.7138, 33.323, 36.1954, 38.1157, 37.8682, 38.3746, 39.8703, 47.1503, 48.6582, 51.1409, 51.8841, 47.7558, 51.8753, 52.2715, 49.269, 51.5693, 43.3736, 43.9983, 44.9699, 45.0482, 46.4542, 45.6002, 42.8536, 44.2655, 44.486, 43.9436, 43.4385, 45.0799, 45.1325, 39.6691, 35.9473, 36.2665, 34.9566, 38.808, 37.0788, 35.6201, 30.6849, 33.4702, 33.9428, 37.8767, 34.5342, 34.4577, 31.3125, 30.5963, 29.5894, 30.3564, 28.5042, 28.8553, 30.8386, 31.8893, 31.274, 29.5603, 30.9101, 30.6386, 34.1985, 34.3147, 34.7539, 34.011, 33.7317, 32.4533, 34.0745, 29.4976, 28.513, 29.037, 30.1018, 28.5389, 25.9316, 27.3258, 27.4999, 29.7454, 29.0688, 30.8941, 32.2293, 31.6354, 31.9935, 32.952, 33.2416, 33.0331, 38.032, 37.5651, 36.9135, 37.5231, 38.0395, 29.7204, 28.9981, 29.1216, 27.0848, 28.1559, 27.2822, 30.6811, 34.6205, 35.4262, 38.7224, 38.2833, 40.0746, 39.6718, 44.4185, 42.8904, 41.1943, 38.3557, 40.6951, 42.7222, 40.497, 40.1064, 43.9874, 43.9963, 48.3299, 53.1539, 52.6432, 53.9429, 52.3395, 54.9532, 56.6641, 56.4741, 53.0552, 48.164, 49.2256, 49.2035, 48.1783, 55.3572, 55.2907, 57.4033, 60.4543, 66.8881, 63.5047, 62.6721, 65.8253, 74.3171, 84.931, 93.4472, 90.1332, 90.6788, 89.8481, 80.1843, 76.493, 69.2957, 68.8092, 74.1786, 68.3396, 70.5871, 68.5083, 66.6227, 68.0335, 71.1789, 76.6177, 78.7344, 67.2176, 60.4368, 60.29, 52.4642, 59.1775, 52.0265, 51.6069, 53.04, 47.6108, 53.196, 49.5797, 49.9951],
    daily: [50.4607, 49.5797, 49.3308, 50.5588, 49.9951, 49.9951, 49.9951],
  },
  {
    symbol: "VRT",
    ticker: "VRT",
    company: "Vertiv",
    layer: "infra",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 176.13,
    asOf: "2026-12-31",
    dailyChange: -2.46,
    weekChange: -5.08,
    monthChange: -6.18,
    ytdChange: 8.72,
    high52w: 376.23,
    low52w: 160.78,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/VRT/history/",
    realizedVol: 83,
    sparkline: [23.29, 21.34, 20.05, 21.33, 21.14, 20.47, 13.2, 10.57, 11.84, 13.4, 12.85, 14.58, 13.54, 12.38, 11.63, 12.53, 12.21, 11.3, 10.84, 11.44, 10.87, 10.09, 9.18, 10.23, 8.29, 9.03, 8.94, 10.61, 11.42, 12.83, 13.52, 12.33, 11.83, 11.21, 13.37, 12.33, 9.95, 9.72, 10.95, 10.22, 13.21, 14.96, 14.18, 15.36, 13.84, 13.74, 14.76, 13.64, 13.14, 12.82, 13.66, 14.12, 14.97, 14.52, 14.38, 14.59, 14.46, 16.06, 15.81, 16.36, 14.24, 13.12, 13.09, 14.31, 12.38, 12.43, 12.18, 14.92, 14.98, 15.1, 15.56, 19.74, 19.8, 21.19, 22.54, 23.64, 24.77, 24.65, 26.35, 25.68, 25.95, 35.71, 33.51, 33.97, 37.5, 39.87, 39.2, 38.17, 36.45, 37.2, 39.77, 39.1, 36.74, 36.42, 40.44, 41.83, 43.29, 42.68, 45.14, 47.14, 47.73, 48.78, 48.03, 46.31, 49.52, 53.67, 53.46, 61.47, 63.52, 62.97, 62.7, 70.57, 69.37, 74.16, 82.5, 81.67, 85.34, 83.89, 75.01, 93.49, 93.01, 95.4, 96.81, 106.17, 98.07, 87.68, 91.48, 90.62, 86.57, 91.78, 89.67, 85.31, 77.12, 69.46, 71.46, 79.42, 78.55, 83.03, 71.77, 85.76, 94.54, 98.41, 105.2, 111.84, 112.25, 112.17, 106.9, 125.75, 120.87, 140.15, 127.6, 133.85, 125.78, 120.04, 115.11, 125.67, 128.93, 135.88, 146.32, 117.02, 121.38, 108.05, 95.99, 95.17, 85.04, 87.45, 88.63, 74.25, 59.41, 69.61, 73.21, 86.95, 95, 94.06, 106.04, 104.14, 107.93, 115.36, 110.97, 118.54, 127.16, 127.84, 123.3, 129.06, 137.47, 141.59, 139.93, 133.07, 125.97, 127.55, 124, 134.84, 143.6, 138.62, 160.2, 169.01, 174, 186.06, 192.86, 179.8, 170.97, 159.83, 179.73, 189.02, 161.27, 159.82, 167.58, 175.61, 163.58, 176.93, 182.49, 186.18, 195.58, 234.53, 243.75, 254.89, 241.78, 258.88, 255.88, 251.07, 261.29, 295.11, 307.34, 323.46, 328.31, 339.97, 370.94, 327.46, 315.71, 300.51, 302.87, 333.05, 303.95, 300.53, 318.86, 289.56, 290.36, 241.57, 272.4, 293.84, 261.95, 257.08, 280.53, 257.06, 249.39, 253.28, 252.18, 242.78, 206.42, 194.32, 232.5, 182.86, 202.07, 166.24, 178.71, 191.54, 172.29, 191.81, 185.55, 176.13],
    daily: [185.55, 185.55, 187.58, 183.45, 180.58, 176.13, 176.13],
  },
  {
    symbol: "ANET",
    ticker: "ANET",
    company: "Arista Networks",
    layer: "infra",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 228.02,
    asOf: "2026-12-31",
    dailyChange: -2.24,
    weekChange: -2.78,
    monthChange: 25.2,
    ytdChange: 74.02,
    high52w: 234.69,
    low52w: 116.13,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/ANET/history/",
    realizedVol: 66.53,
    sparkline: [32.435, 29.6575, 30.0475, 30.58, 30.23, 31.48, 30.875, 29.6375, 29.9775, 32.8125, 34.6, 34.87, 32.7575, 31.645, 29.425, 28.8925, 27.745, 27.1625, 25.66, 26.4675, 25.7925, 23.74, 22.735, 24.955, 23.3525, 25.75, 25.4175, 25.595, 29.1575, 31.67, 31.715, 32.5, 30.7575, 29.325, 31.1025, 28.9325, 27.4925, 28.2225, 29.1025, 25.0925, 27.63, 30.3675, 32.7675, 32.1375, 33.87, 33.94, 33.76, 31.975, 30.915, 29.9425, 30.3375, 28.1125, 28.75, 28.7825, 31.515, 32.99, 33.3175, 34.5575, 33.8825, 35.17, 36.615, 40.815, 42.235, 41.965, 39.9625, 40.9, 38.9675, 40.04, 34.495, 34.6575, 35.9775, 42.5875, 40.625, 40.63, 39.4475, 37.205, 40.515, 39.5, 41.395, 42.91, 37.7725, 44.9, 43.735, 45.135, 45.225, 49.34, 49.1175, 46.18, 45.085, 45.9825, 48.505, 47.4625, 46.5275, 44.0475, 53.1225, 51.71, 53.6575, 54.5975, 54.16, 56.0075, 58.9, 59.565, 58.8775, 57.73, 63.0075, 65.8775, 66.1, 68.275, 70.6125, 65.4375, 66.915, 71.935, 68.2775, 69.4325, 76.605, 72.495, 74.4, 67.805, 61.5225, 66.175, 68.6, 78.5075, 79.9725, 76.6375, 74.4125, 74.1975, 82.125, 84.34, 87.62, 91.535, 90.475, 82.64, 79.8025, 79.835, 83.9525, 88.4725, 88.7825, 88.345, 78.5775, 89.94, 96.115, 95.065, 98.9925, 104.23, 100.5, 98.5225, 98.5425, 100.11, 93.5975, 101.62, 101.46, 108.25, 112.37, 112.81, 113.03, 115.2, 114.34, 119.95, 129.17, 115.23, 118.47, 106.87, 98.3, 93.05, 83.36, 83.51, 83.13, 77.94, 64.37, 72.67, 71.2, 77.91, 91.02, 86.52, 96.42, 91.2, 86.64, 97.25, 92.35, 86.25, 99.39, 102.52, 108.57, 111.78, 114.28, 117.57, 139.18, 137.3, 133.25, 136.55, 142.85, 139.39, 149.61, 142.5, 145.5, 154.1, 143.1, 153.82, 157.69, 134.65, 131.37, 117.43, 130.68, 128.59, 124.76, 131.12, 131.84, 133.6, 122.89, 129.83, 136.34, 141.74, 137.49, 141.59, 132.79, 133.5, 132.89, 133.57, 131.22, 120.77, 126.68, 147.35, 164.23, 176.91, 172.7, 141.77, 141.97, 154.03, 159.47, 154.27, 163.24, 169.67, 157.6, 159.99, 186.96, 168.61, 173.99, 180.35, 188.67, 198.82, 188.65, 195.38, 193.78, 199.59, 199.39, 206.55, 207.35, 216.74, 176.98, 172.37, 168.86, 170.8, 197.29, 167.62, 174.73, 196.05, 189.56, 226.2, 234.54, 228.02],
    daily: [234.54, 234.54, 234.69, 232.72, 233.24, 228.02, 228.02],
  },
  {
    symbol: "ETN",
    ticker: "ETN",
    company: "Eaton",
    layer: "infra",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 324.49,
    asOf: "2026-12-31",
    dailyChange: -2.01,
    weekChange: -3.22,
    monthChange: -1.81,
    ytdChange: 1.88,
    high52w: 459.96,
    low52w: 306.34,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/ETN/history/",
    realizedVol: 51.28,
    sparkline: [170.92, 160.54, 156.69, 151, 150.66, 153.36, 154.12, 149.78, 146.92, 155.58, 154.18, 151.81, 145.18, 139.91, 146.04, 145.02, 147.29, 141.33, 134.14, 139.82, 140.35, 137.03, 125.52, 131.83, 127.37, 127.82, 128.99, 136.65, 148.39, 148.65, 152.44, 150.84, 141.08, 137.3, 145.71, 138.27, 134.14, 133.36, 136.83, 134.31, 139.33, 150.28, 158.69, 161.6, 165.01, 166.11, 163.31, 158.28, 154.5, 156.8, 156.95, 161.1, 164.45, 155.51, 162.24, 163.24, 170.91, 175.24, 173.25, 177.55, 170.3, 160.15, 163.64, 171.34, 156.25, 161.82, 162.88, 167.12, 171.05, 168.58, 174.15, 182.46, 186.48, 187.3, 191.26, 194.46, 201.1, 198.46, 203.46, 207.69, 203.3, 215.9, 218.36, 214.65, 224.25, 233.67, 236.13, 217.64, 212.66, 213.28, 210.19, 208.6, 193.99, 195.31, 214.79, 221.82, 227.8, 228.72, 230.46, 232.31, 237.41, 238.64, 240.82, 234.86, 242.11, 244.6, 245.89, 270.1, 277.96, 277.52, 284.93, 293.7, 297.49, 297.9, 316.58, 312.68, 330.51, 318.5, 303.02, 324.3, 320.5, 330.57, 330.24, 340.89, 332.85, 314.83, 319.02, 320.06, 313.55, 317.37, 330.48, 311.89, 297.79, 280.26, 291.64, 296.68, 300, 306.93, 284.97, 305.8, 330.6, 328.45, 333.05, 341.39, 348.18, 344.49, 335, 366.67, 358.99, 377.41, 375.42, 371.22, 356.01, 338.12, 334.63, 342.58, 341.45, 346.28, 368.98, 326.44, 313.05, 309.17, 297.37, 293.32, 284.98, 293.61, 295.44, 274.17, 246.52, 277.53, 268.32, 288.82, 299.71, 309.87, 329.07, 321.06, 320.2, 331.45, 323.66, 331.23, 353.23, 362.22, 360.62, 378.62, 392.17, 381.29, 362.84, 351.03, 347.61, 349.14, 349.03, 365.9, 374.5, 365.58, 373.46, 369.08, 373.3, 376.29, 381.56, 373.77, 352.39, 331.71, 345.89, 337.66, 331.98, 317.8, 322.17, 327.31, 324.51, 343.75, 331.22, 351.42, 373.82, 389.25, 373.38, 375.92, 347.75, 355.4, 356.8, 357.36, 361.1, 403, 406.21, 423.92, 425.55, 401.51, 399.44, 391.35, 400.6, 395.94, 391.39, 421.77, 402.68, 398.52, 407.28, 399.99, 404.07, 415.2, 448.68, 451.51, 419.2, 402.78, 410.85, 425.37, 424.77, 439.98, 436.11, 429.65, 391.25, 366.11, 369.97, 341.72, 352.97, 311.33, 325.92, 342.78, 320.37, 335.34, 335.28, 324.49],
    daily: [335.28, 335.28, 336.07, 333.16, 331.14, 324.49, 324.49],
  },
  {
    symbol: "CEG",
    ticker: "CEG",
    company: "Constellation Energy",
    layer: "infra",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 267.2,
    asOf: "2026-12-31",
    dailyChange: -1.4,
    weekChange: -4.79,
    monthChange: 11.47,
    ytdChange: -24.36,
    high52w: 366.25,
    low52w: 225.93,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/CEG/history/",
    realizedVol: 53.68,
    sparkline: [null, 45, 46.75, 50.14, 48.09, 45.41, 43.91, 51, 49.32, 49.01, 53.8, 58.02, 64.02, 62.55, 62.43, 59.21, 60.27, 54.61, 56.65, 66.6, 65.17, 59.79, 58.1, 59.28, 57.6, 59.65, 55.66, 54, 66.1, 74.3, 81.5, 80.84, 80.83, 81.07, 87.51, 85.57, 83.85, 83.19, 84.39, 81.26, 87.28, 93.75, 94.32, 92.31, 93.3, 97.16, 92.04, 89.72, 88.2, 88.04, 86.21, 83.5, 85.16, 83, 86.58, 83.2, 86.81, 84.55, 79.27, 78.98, 77.55, 76.77, 73.44, 78.5, 76.96, 76.43, 76.55, 77.4, 79.49, 79.85, 82.3, 83.85, 87.54, 93.29, 92.89, 90.36, 91.55, 91.33, 95, 96.6, 95.74, 103.94, 106.56, 104.77, 105.87, 107.29, 108.64, 109.93, 110.36, 109.08, 110.17, 113.69, 112.1, 110.78, 117.07, 121.77, 121.69, 123.86, 119.88, 111.21, 118.75, 115.33, 116.89, 116.24, 112.91, 114.45, 121.27, 129.71, 132.17, 131.16, 133.99, 169.99, 170.57, 165.52, 178.24, 184.85, 193.08, 191.67, 180.9, 188.37, 194.86, 214.93, 213.11, 230.63, 217.25, 198, 214.9, 218.13, 200.27, 211.29, 217.14, 189.3, 175.04, 167.08, 189.87, 189.98, 194.99, 196.7, 173.11, 195.98, 254.98, 257, 285.52, 266.22, 270.16, 264.41, 258.1, 239.37, 224.28, 249.89, 256.56, 253.63, 239.07, 227.02, 226.54, 252.4, 305.19, 316.36, 347.44, 299.98, 309.79, 317.3, 284.44, 250.54, 212.54, 216.46, 222.48, 205.39, 170.96, 208.25, 206.68, 222.99, 247.26, 271.37, 291.12, 297.49, 306.15, 298.8, 296.89, 304.92, 320.17, 311.88, 321.54, 321.42, 327.35, 340.77, 335.77, 322.23, 310.16, 307.98, 301.58, 323.48, 330.9, 331.26, 360, 368.49, 386.5, 389.19, 377, 358.39, 338.52, 338.11, 364.36, 359.82, 351.98, 355.4, 360.46, 366.25, 342.52, 307.71, 289.06, 280.68, 261.42, 288.43, 294.84, 329.88, 319.06, 301.77, 281.99, 301.49, 272.82, 286.5, 296.21, 313.53, 307.81, 303.63, 267.2, 294.07, 287.75, 254.83, 253.76, 274.06, 264.02, 239.25, 251.38, 252.39, 274.35, 262.75, 269.89, 282.5, 272.88, 276.75, 298.96, 284.75, 254.71, 263.27, 257.49, 298.07, 271.37, 253.45, 262.38, 249.95, 280.2, 237.41, 238.1, 248.05, 225.93, 273.67, 280.65, 267.2],
    daily: [280.65, 280.65, 275.06, 278.82, 270.99, 267.2, 267.2],
  },
  {
    symbol: "GEV",
    ticker: "GEV",
    company: "GE Vernova",
    layer: "infra",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 796.68,
    asOf: "2026-12-31",
    dailyChange: -1.28,
    weekChange: -2.1,
    monthChange: 2.63,
    ytdChange: 21.9,
    high52w: 1174.86,
    low52w: 622.5,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/GEV/history/",
    realizedVol: 64.43,
    sparkline: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, 136.75, 122.7, 134, 135.1, 153.07, 166.26, 167.27, 162.62, 177.43, 175.9, 162.08, 170.17, 175.73, 171.51, 176.23, 180.45, 163.34, 173.11, 164.73, 179.11, 184.06, 183.29, 201, 198.33, 225.59, 245.46, 249.86, 265.59, 266.89, 272.72, 293.54, 301.09, 341.18, 329.76, 349.16, 334.12, 346.51, 332.01, 342.66, 333.8, 354.03, 367.1, 401.41, 420.49, 372.88, 377.97, 367.59, 327.88, 335.18, 289.3, 313.63, 333.87, 302.93, 271.48, 321.43, 323.55, 372.42, 396.32, 399.26, 428.06, 464.39, 472.98, 485, 478.45, 486.96, 519.66, 517.04, 539.16, 574.6, 644.59, 656.5, 649.09, 621.91, 607.07, 612.97, 582.08, 625.55, 624.17, 605.17, 594.99, 604.56, 600, 584.39, 585.14, 575.13, 578.31, 555.84, 599.77, 631.32, 671.71, 658.28, 663.46, 679.55, 622.5, 681.55, 657.78, 726.37, 779.35, 802.13, 830.34, 873.6, 789.23, 805.02, 851.07, 853.16, 898.57, 991.32, 1002.75, 1149.19, 1062.95, 1040.15, 1049.23, 1038.74, 968.32, 933.61, 940.66, 1109.73, 1045.17, 1113.11, 1091.57, 1057.84, 1014.75, 990.29, 990.32, 1063.25, 956.85, 911.93, 941.95, 957.27, 940.33, 957.63, 988.7, 1004.73, 921.2, 815, 857.87, 774.11, 803.13, 699.33, 735.31, 785.17, 684.93, 817.66, 813.74, 796.68],
    daily: [813.74, 813.74, 816.09, 809.29, 807.05, 796.68, 796.68],
  },
  {
    symbol: "EQIX",
    ticker: "EQIX",
    company: "Equinix",
    layer: "infra",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 1049.22,
    asOf: "2026-12-31",
    dailyChange: -1.47,
    weekChange: -2.21,
    monthChange: 6.7,
    ytdChange: 36.95,
    high52w: 1115.94,
    low52w: 764.11,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/EQIX/history/",
    realizedVol: 29.22,
    sparkline: [746.76, 721.58, 707.56, 702.15, 671.52, 692.94, 715.74, 720.92, 693.55, 732.26, 710.14, 763, 768.78, 735.24, 745.41, 719.08, 713.44, 659.8, 651.79, 693.68, 678.44, 649.17, 632.81, 689.17, 673.03, 650.52, 619.75, 653.78, 703.74, 697.51, 704.56, 696.79, 670.74, 631.16, 657.89, 624.75, 593.13, 568.84, 541.86, 505.39, 534.6, 568.05, 611.09, 660.6, 647.41, 674.66, 691.47, 675.8, 667.84, 657.68, 655.03, 673.94, 721.89, 720.06, 730.22, 733, 729.75, 716.76, 684.8, 705.41, 665.63, 690.85, 681.7, 721.04, 711.23, 688.68, 713, 724.08, 740, 739.23, 723.58, 729.15, 757.61, 743.69, 778.61, 746.11, 783.94, 772.31, 805.73, 807.12, 797.36, 757.88, 774.17, 749.77, 770.92, 777.52, 771.44, 776.22, 731.91, 726.26, 723.66, 742.64, 705.62, 710.39, 770.76, 767.27, 774.64, 795, 824.42, 801.77, 803.73, 799.68, 805.39, 788.39, 815.02, 802.69, 810.98, 843.47, 855.76, 856.23, 882.29, 900.53, 910.1, 850.39, 800.97, 825.33, 784.41, 764.05, 748, 731.61, 700.18, 757.68, 799.83, 766.12, 762.98, 753.39, 766.26, 765, 756.6, 754.49, 804.84, 786.82, 772.43, 806.65, 818.88, 828.66, 827.96, 834.36, 817.96, 871.54, 877.2, 882.69, 876.88, 871.56, 895.2, 914.33, 888.3, 921.06, 897.37, 936.37, 981.48, 985, 965, 927.22, 942.66, 959.97, 899.83, 915.59, 940.85, 913.66, 933.27, 933.6, 919.68, 904.62, 859.52, 837.68, 834.59, 803, 766.21, 776.83, 790.15, 838.1, 875.85, 864.39, 875.92, 863.46, 888.82, 914.43, 892.64, 882.88, 785.11, 787, 756.7, 777.78, 801.43, 771.75, 776.2, 781.31, 786.47, 786.19, 773.68, 788.61, 791.25, 790.34, 778.74, 800.6, 813.93, 839.49, 846.01, 824.75, 785.57, 754.68, 753.31, 741.58, 750.32, 758.51, 763.3, 764.11, 800.35, 801.78, 791.27, 820.93, 848.12, 956.19, 928.11, 974.26, 937.2, 969.9, 959.16, 963, 1000.37, 1030.24, 1088.62, 1108.76, 1085.03, 1072.08, 1059.44, 1079.79, 1068.04, 1080.95, 1055.85, 1092.19, 1091.3, 1002.02, 1051.21, 1020, 1084.24, 1019.28, 1042.62, 1102.1, 1065.39, 1044.41, 1035.98, 1037.72, 1021.34, 1008.08, 1025.72, 1026.06, 985.98, 955.03, 1013.7, 1012.71, 1053.79, 968.22, 984.87, 1014.52, 985.81, 1054.31, 1072.96, 1049.22],
    daily: [1072.96, 1072.96, 1077.65, 1072.01, 1064.84, 1049.22, 1049.22],
  },
  {
    symbol: "SU.PA",
    ticker: "SU",
    company: "Schneider Electric",
    layer: "infra",
    country: "France",
    flag: "🇫🇷",
    listingCurrency: "EUR",
    value: 251.95,
    asOf: "2026-12-31",
    dailyChange: -0.22,
    weekChange: 0.07,
    monthChange: 2.26,
    ytdChange: -8.7,
    high52w: 359.01,
    low52w: 237.5,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/SU.PA/history/",
    realizedVol: 32.59,
    sparkline: [186.73, 178.73, 164.49, 167.72, 167.19, 164.63, 156.94, 143.45, 155.76, 167.65, 160.61, 170.94, 158.08, 153.99, 154.21, 144.64, 133.85, 134.39, 132.89, 137.17, 139.74, 131.15, 122.11, 122.81, 116.57, 119.23, 117.86, 128.36, 137.13, 135.41, 139.42, 135.71, 124.34, 120.32, 126.21, 120.78, 112.59, 114.95, 116.22, 118.85, 122.65, 129.8, 128.34, 144.71, 147.43, 148.13, 147.9, 146.12, 139.2, 139.09, 139.36, 149.31, 161.14, 155.4, 161.11, 168.85, 161.16, 166.66, 157.91, 164.17, 161.23, 155.05, 154.18, 167.58, 155.53, 166.28, 167.42, 174.11, 174.87, 172.59, 177.36, 175.88, 178.22, 176.77, 178.4, 173.26, 180.91, 170.9, 182.09, 181.07, 178.01, 176.28, 174.98, 167.82, 169.03, 170.73, 168.08, 167.47, 164.34, 165.81, 164.08, 161.34, 149.74, 151.14, 160.03, 171.53, 180.19, 181.35, 184.95, 188.8, 199.14, 199.17, 201.2, 189.5, 195.93, 193.1, 198.63, 205.2, 211.19, 217.52, 227.12, 226.8, 232.2, 233.99, 236.85, 226.7, 225.03, 224.62, 221.82, 233.21, 232.16, 252.37, 249.04, 257.56, 246.45, 247.14, 237.54, 242.5, 240.19, 246.21, 255.4, 243, 238.24, 219.53, 229.72, 243.48, 252.25, 254.52, 238.83, 251.69, 261.41, 268.64, 259.06, 264.11, 266.46, 262.32, 261.16, 259.89, 255.09, 253.1, 257.21, 266.44, 256.3, 248.5, 251.25, 246.64, 258.01, 266.77, 281.91, 255.1, 246.25, 257.93, 270.28, 243.19, 241.54, 247.51, 251.6, 234.54, 209.28, 221.78, 233.98, 247.74, 243.78, 241.1, 245.29, 244.99, 251.86, 260.75, 255.73, 246.43, 268.92, 261.21, 263.55, 275.46, 277.74, 244.35, 259.22, 257.03, 250.15, 245.37, 254.47, 272.25, 272.49, 274.37, 292.78, 283.67, 287.93, 294.69, 284.8, 266.61, 274.11, 256.41, 267.96, 274.19, 276.35, 276.55, 277.49, 278.54, 274.48, 272.99, 272.53, 289.93, 297.86, 312.02, 308.23, 326.59, 289.45, 285.74, 274.56, 264.38, 273.71, 304.21, 328.33, 322.48, 313.85, 319.8, 307.59, 312.67, 314.57, 312.44, 307.11, 331.44, 313.64, 319.95, 308.3, 300.37, 304.96, 333.72, 350.01, 353.44, 346.9, 351.73, 334.9, 337.97, 327.93, 331.01, 340.87, 298.71, 284.03, 259.66, 265.59, 256.73, 269.02, 248.52, 241.61, 250.11, 243.22, 246.24, 251.76, 251.95],
    daily: [251.76, 251.76, 253.5, 254.62, 252.5, 251.95, 251.95],
  },
  {
    symbol: "SMCI",
    ticker: "SMCI",
    company: "Super Micro",
    layer: "systems",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 25.65,
    asOf: "2026-12-31",
    dailyChange: -1.61,
    weekChange: -7.33,
    monthChange: 7.86,
    ytdChange: -12.37,
    high52w: 50.17,
    low52w: 20.53,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/SMCI/history/",
    realizedVol: 83.67,
    sparkline: [4.557, 4.101, 4.015, 3.82, 3.806, 3.916, 4.017, 4.157, 4.159, 4.289, 4.199, 3.792, 3.531, 3.652, 4.236, 4.21, 5.121, 5.235, 4.976, 4.947, 5.481, 4.875, 4.312, 4.27, 3.913, 4.046, 4.216, 5.072, 5.401, 5.909, 6.531, 6.983, 6.982, 6.454, 6.688, 6.23, 5.343, 5.507, 5.893, 5.402, 6.453, 6.872, 7.663, 8.347, 8.649, 9.387, 8.67, 8.402, 8.073, 8.219, 8.21, 8.439, 8.058, 7.198, 7.43, 8.434, 9.002, 9.198, 9.816, 9.783, 9.276, 9.55, 11.083, 10.655, 10.069, 10.915, 10.732, 10.543, 13.723, 13.45, 16.419, 21.918, 22.194, 26.166, 23.077, 21.606, 24.925, 26.001, 29.538, 30.315, 33.45, 33.809, 25.443, 24.355, 25.396, 28.216, 28.066, 24.926, 23.575, 27.422, 28.967, 28.52, 24.858, 24.14, 25.5, 26.603, 28.859, 28.567, 26.963, 27.265, 30.011, 28.972, 28.426, 29.213, 33.956, 42.336, 47.415, 57.963, 74.029, 80.332, 86.001, 90.548, 114, 106.88, 97.274, 101, 94.802, 89.849, 71.365, 85.744, 78.27, 79.85, 88.789, 88.388, 78.451, 76.911, 84.454, 90.526, 81.935, 84.658, 90.996, 79.678, 71.219, 62.465, 50.876, 62.88, 61.324, 43.77, 38.646, 45.716, 45.727, 41.974, 41.23, 47.8, 47.26, 47.27, 26.05, 24.52, 18.58, 33.15, 32.64, 43.93, 36.45, 31.59, 31.98, 33.33, 32.6, 30.82, 33.27, 28.52, 36.28, 47.91, 56.07, 41.46, 38.24, 42.17, 42.15, 34.26, 29.82, 33.15, 31.51, 36.47, 33.71, 31.99, 46.15, 40.09, 40.02, 41.55, 41.56, 45.32, 47.58, 48.56, 49.24, 51.77, 54.47, 56.64, 44.6, 45.37, 43.88, 41.54, 40.41, 45, 45.81, 45.82, 51.96, 52.86, 52.18, 48.29, 51.96, 39.76, 36.42, 32.19, 33.85, 34.69, 32.33, 31.11, 30.64, 30.96, 30.16, 32.64, 31.7, 29.11, 34.38, 30.54, 32.42, 32.39, 31.31, 30.75, 20.53, 21.97, 23.22, 25.26, 28.56, 29.08, 27.09, 35.37, 31.04, 35.58, 46.09, 41.64, 30.46, 30.66, 30.63, 27.22, 28.31, 24.18, 30.1, 28.4, 31.13, 39.84, 37.24, 37.08, 39.59, 40.1, 39.09, 43.26, 43.69, 41.86, 31.63, 32.94, 32.95, 28.76, 26.87, 21.65, 23.76, 24.53, 21.58, 26.06, 27.68, 25.65],
    daily: [27.68, 27.68, 26.73, 26.34, 26.07, 25.65, 25.65],
  },
  {
    symbol: "DELL",
    ticker: "DELL",
    company: "Dell Technologies",
    layer: "systems",
    country: "United States",
    flag: "🇺🇸",
    listingCurrency: "USD",
    value: 357.6,
    asOf: "2026-12-31",
    dailyChange: -0.49,
    weekChange: -3.28,
    monthChange: 8.89,
    ytdChange: 184.08,
    high52w: 588.4,
    low52w: 111.07,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/DELL/history/",
    realizedVol: 100.76,
    sparkline: [60.53, 55.57, 56.24, 58.74, 59.51, 58.9, 51.46, 51.96, 52.01, 51.83, 54.79, 48.8, 47.39, 46.94, 46.87, 47.01, 45.58, 45.09, 40.05, 49.58, 51.02, 49.16, 47.59, 50.25, 42.74, 42.92, 43.46, 43.34, 45.06, 45.41, 48.22, 47.67, 41.43, 37.79, 39.79, 37.96, 35.52, 34.17, 34.6, 34.26, 36.85, 39.16, 39, 42.68, 42.04, 44.63, 44.54, 41.83, 39.25, 39.12, 40.22, 42.42, 40.18, 40.26, 40.31, 42.24, 42.72, 42.48, 41.61, 39.79, 36.72, 37.22, 37.38, 40.21, 40.23, 43.28, 43.11, 43.49, 45.39, 44.76, 47.75, 48.51, 47.27, 47.61, 49.67, 50.87, 54.11, 53.53, 55.42, 53.56, 52.61, 53.24, 56.84, 54.93, 56.21, 68.19, 70.5, 69.29, 70.05, 68.9, 66.41, 68.04, 65.91, 65.96, 69.51, 73.5, 73.6, 74.41, 71.93, 68.7, 71.62, 75.71, 76.5, 75.84, 79.31, 83.19, 84.22, 86.32, 86.2, 84.21, 90.35, 124.59, 116.25, 107, 112.24, 114.11, 132.72, 117.76, 114.87, 125.06, 125.1, 132.77, 149.52, 160.18, 139.56, 129.97, 134.98, 145.06, 137.91, 138.96, 139.57, 125.79, 113.56, 102.29, 92.55, 111.3, 112.01, 115.54, 102, 114.3, 117.5, 120.22, 120.42, 127.73, 126.46, 122.55, 130.87, 134.23, 131.64, 144.21, 127.59, 123.4, 118.45, 115.77, 117.33, 119.91, 114.77, 109.64, 113.73, 103.6, 106.37, 114.38, 117.6, 102.76, 91.46, 95.67, 97.57, 92.29, 71.63, 81.93, 84.8, 94.89, 94.59, 95.91, 114.19, 112.11, 111.27, 113.75, 109.56, 119.37, 123.99, 125.22, 126.83, 131.24, 131.22, 127.32, 137.61, 138.28, 130.84, 122.15, 124.83, 125.04, 131.94, 130.76, 140.74, 150.57, 149.59, 158.64, 162.01, 146.7, 133.76, 122.51, 133.35, 138.91, 129.98, 126.42, 129.24, 127.8, 120.62, 120.53, 115.43, 114.44, 121.05, 117.49, 122.27, 148.08, 146.48, 151.62, 157.67, 171.81, 174.37, 177.8, 196.55, 216.09, 210.17, 260.46, 241.99, 295.19, 420.91, 394.39, 395.57, 409.5, 399.49, 394.32, 434.97, 396.34, 437.5, 405.37, 453.77, 490.81, 442.08, 456.24, 524.14, 567.29, 568.06, 562.89, 562.52, 586.06, 451.71, 456.44, 424.3, 328.53, 344.53, 278.02, 316.96, 355.17, 300.8, 354.25, 369.71, 357.6],
    daily: [369.71, 369.71, 357.63, 357.18, 359.36, 357.6, 357.6],
  },
  {
    symbol: "000660.KS",
    ticker: "000660",
    company: "SK hynix",
    layer: "systems",
    country: "South Korea",
    flag: "🇰🇷",
    listingCurrency: "KRW",
    value: 844.76,
    asOf: "2026-12-30",
    dailyChange: -2.37,
    weekChange: -4.09,
    monthChange: -9.07,
    ytdChange: 86.17,
    high52w: 1906.19,
    low52w: 468.95,
    range52wAsOf: "2026-12-30",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/000660.KS/history/",
    realizedVol: 77.23,
    sparkline: [108.29, 99.7962, 100.13, 103.72, 110.06, 109.71, 101.99, 106.97, 96.0443, 102.45, 96.9159, 95.5126, 91.6036, 87.7977, 88.9343, 88.4232, 84.7324, 87.1586, 89.0349, 84.2012, 86.2319, 81.8816, 74.8343, 70.4718, 67.9501, 73.0551, 74.9897, 76.5199, 75.5897, 75.6482, 71.3941, 72.65, 71.2659, 67.6703, 65.7785, 65.2067, 59.4873, 58.105, 64.752, 66.7692, 63.273, 58.7055, 59.3545, 69.2916, 65.835, 64.5729, 62.8429, 61.9005, 59.5247, 60.3007, 58.8549, 65.2184, 69.1614, 71.0935, 74.2785, 75.2714, 73.9393, 71.3754, 70.1035, 66.5873, 62.8418, 64.535, 67.8696, 68.3378, 67.6055, 68.6168, 67.3164, 66.8215, 66.4305, 65.5698, 72.8981, 82.0504, 84.0157, 89.0205, 93.6184, 87.5051, 87.0702, 85.3944, 93.1459, 90.0344, 99.6978, 92.6412, 87.4591, 87.5228, 87.8172, 90.5907, 85.2311, 92.234, 87.4609, 84.7276, 89.4462, 92.4841, 93.0521, 88.2, 94.3255, 99.2245, 100.51, 98.4479, 102.26, 97.1236, 108.37, 108.85, 109.29, 104.86, 102.21, 105.63, 101.79, 101.51, 107.56, 110.57, 121.61, 117.15, 130.11, 121.94, 127.22, 135.58, 135.27, 137, 125.63, 129.62, 126.92, 131.76, 141.08, 145.22, 137.54, 151.99, 160.87, 168.13, 170.52, 170.98, 169.92, 151.24, 138.84, 126.52, 124.84, 146.46, 138.48, 130.32, 117.35, 121.88, 118.33, 139.95, 130.47, 137.8, 136.71, 146.04, 132.71, 146.13, 127.21, 126.25, 114.76, 119.36, 122.91, 117.22, 118.95, 123.6, 139.84, 147.59, 154.12, 138.17, 140.76, 145.96, 146.33, 131.19, 133.01, 140.72, 147.02, 136.33, 125.6, 124.51, 123.74, 128.95, 129.61, 135.41, 146.38, 144.79, 149.23, 164.94, 174.47, 186.92, 209.94, 199.32, 214.55, 193.31, 193.88, 185.41, 185.2, 200.54, 179.34, 194.31, 196.47, 236.42, 257.85, 238.84, 282.13, 301.09, 328.81, 355.19, 392.55, 400.58, 381.29, 353.64, 362.67, 369.47, 388.21, 371.01, 414.1, 468.95, 513.08, 514.69, 524.17, 636.22, 570.48, 610.73, 655.5, 740.76, 624.53, 618.8, 675.91, 618.55, 580.43, 697.08, 763.23, 825.7, 864.61, 1158.93, 1218.07, 1290.22, 1560.23, 1350.23, 1416.92, 1797.65, 1728.44, 1572.5, 1447.63, 1239.4, 1193.32, 1209.35, 999.79, 1161.03, 1243.9, 1197.44, 1215.13, 1344.04, 1346.11, 1378.89, 1353.09, 1255.34, 948.58, 963.05, 1059.81, 834.6, 911.69, 833.84, 826.18, 951.85, 878.64, 911.44, 881.57, 844.76],
    daily: [881.57, 881.57, 850.55, 865.28, 844.76, 844.76, 844.76],
  },
  {
    symbol: "005930.KS",
    ticker: "005930",
    company: "Samsung Electronics",
    layer: "systems",
    country: "South Korea",
    flag: "🇰🇷",
    listingCurrency: "KRW",
    value: 132.35,
    asOf: "2026-12-30",
    dailyChange: -2.28,
    weekChange: -2.18,
    monthChange: -8.07,
    ytdChange: 58.37,
    high52w: 238.54,
    low52w: 89.0111,
    range52wAsOf: "2026-12-30",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/005930.KS/history/",
    realizedVol: 63.71,
    sparkline: [65.1436, 63.3999, 60.9077, 61.6497, 62.4505, 61.9859, 59.6186, 60.4483, 56.9754, 58.4138, 57.3282, 56.8958, 55.4529, 54.1419, 53.924, 52.9753, 52.4159, 51.5204, 53.8166, 52.8243, 53.8345, 50.4739, 46.4221, 44.9296, 43.6434, 45.2356, 45.5865, 46.9067, 47.4076, 47.2321, 46.0657, 45.8961, 44.9627, 42.4323, 40.4567, 40.1822, 38.8271, 37.1285, 39.902, 39.3624, 39.0824, 40.3336, 41.7237, 46.6143, 46.0249, 46.2861, 46.3457, 45.8747, 45.175, 45.0318, 43.3957, 46.3043, 49.0667, 50.155, 52.4415, 51.841, 49.741, 48.5663, 47.2236, 46.1459, 44.887, 47.0952, 48.9781, 49.3637, 49.3194, 50.0219, 49.6374, 48.9029, 48.7556, 48.1998, 51.2459, 52.8218, 54.9949, 55.5414, 56.5332, 55.1529, 54.5701, 53.3906, 57.9399, 54.9906, 54.9896, 52.6844, 51.2011, 49.5116, 50.5797, 53.5995, 52.6979, 54.2553, 51.2985, 50.5263, 49.032, 50.4324, 50.7289, 49.8393, 52.1864, 53.604, 56.095, 55.1462, 55.5273, 55.3033, 56.7373, 58.7593, 60.629, 58.4175, 55.7169, 55.8438, 54.9389, 56.586, 55.8142, 54.8333, 54.9289, 55.0481, 55.4807, 54.6932, 59.1153, 61.0461, 62.5296, 61.1914, 56.2563, 55.916, 56.8648, 58.005, 57.502, 55.4979, 53.4305, 56.6197, 57.944, 57.4787, 58.762, 63.1045, 61.5488, 60.9281, 58.5625, 58.1459, 54.3763, 58.8188, 58.005, 55.744, 51.6961, 48.2148, 47.4537, 48.8845, 45.4133, 43.9344, 43.2101, 40.6156, 42.4639, 41.5428, 38.1916, 40.0114, 38.9005, 38.6431, 39.2896, 36.8708, 36.6056, 36.9653, 38.0009, 36.9499, 37.4495, 36.347, 37.2361, 38.9229, 40.651, 37.5898, 37.1241, 37.6403, 42.0925, 41.1796, 38.6715, 38.0155, 39.1026, 38.9494, 37.8371, 39.0355, 40.658, 39.2373, 41.0096, 43.4211, 43.1919, 43.2762, 44.9451, 46.6436, 45.6055, 48.2186, 48.0321, 49.5146, 51.8423, 51.93, 51.0142, 50.3464, 49.926, 54.2641, 58.2437, 59.1233, 64.0239, 66.4083, 69.1521, 68.8099, 75.4905, 67.6152, 66.1805, 64.3475, 68.7697, 73.6223, 74.0388, 72.0991, 80.8838, 89.0111, 95.8568, 101.37, 103.95, 112.34, 107.84, 125.75, 131.31, 151.15, 127.2, 124.78, 133.84, 119.4, 123.37, 139.82, 146.15, 148.32, 148.25, 184.56, 181.14, 194.43, 212, 214.6, 212.54, 230.23, 219.53, 200.7, 189.25, 171.58, 169.26, 184.78, 162.41, 193.74, 202.4, 186.17, 188.5, 192.48, 189.19, 211.43, 202.85, 195.66, 160.71, 162.52, 168.16, 139.12, 154.45, 137.18, 133.31, 143.42, 132.66, 132.51, 137.47, 132.35],
    daily: [137.47, 137.47, 134.03, 135.44, 132.35, 132.35, 132.35],
  },
  {
    symbol: "2317.TW",
    ticker: "2317",
    company: "Hon Hai (Foxconn)",
    layer: "systems",
    country: "Taiwan",
    flag: "🇹🇼",
    listingCurrency: "TWD",
    value: 6.7893,
    asOf: "2026-12-31",
    dailyChange: -0.63,
    weekChange: -0.26,
    monthChange: -1.56,
    ytdChange: -7.97,
    high52w: 9.8163,
    low52w: 5.8522,
    range52wAsOf: "2026-12-31",
    range52wBasis: "daily-closes",
    range52wSource: "Yahoo Finance · daily closes converted to USD",
    range52wSourceUrl: "https://finance.yahoo.com/quote/2317.TW/history/",
    realizedVol: 54.88,
    sparkline: [3.7546, 3.6936, 3.6826, 3.6826, 3.8093, 3.79, 3.6698, 3.7432, 3.6572, 3.7618, 3.6996, 3.6518, 3.5766, 3.5559, 3.5337, 3.4632, 3.5127, 3.4874, 3.6148, 3.7526, 3.9137, 3.8532, 3.6874, 3.7146, 3.5744, 3.4283, 3.5095, 3.5475, 3.6437, 3.6058, 3.7563, 3.7032, 3.6604, 3.519, 3.4686, 3.4431, 3.3768, 3.2247, 3.4085, 3.2968, 3.2249, 3.2456, 3.126, 3.1845, 3.2393, 3.2511, 3.4491, 3.3483, 3.2619, 3.2856, 3.2562, 3.2133, 3.2514, 3.2345, 3.2345, 3.3714, 3.383, 3.4211, 3.3352, 3.3495, 3.3102, 3.388, 3.5006, 3.4265, 3.3759, 3.4317, 3.4032, 3.412, 3.4282, 3.339, 3.3561, 3.3323, 3.5314, 3.5241, 3.6211, 3.6507, 3.6314, 3.3677, 3.5371, 3.4635, 3.4988, 3.5082, 3.4182, 3.3233, 3.3947, 3.3797, 3.3093, 3.3261, 3.2672, 3.2272, 3.276, 3.3416, 3.1995, 3.0347, 2.9789, 3.0136, 3.2195, 3.2106, 3.2033, 3.2297, 3.2548, 3.3181, 3.4041, 3.349, 3.2531, 3.1823, 3.2732, 3.2657, 3.2401, 3.2467, 3.2746, 3.2263, 3.3402, 4.187, 4.5636, 4.7317, 4.9627, 4.6704, 4.4114, 4.7647, 4.8229, 5.2414, 5.292, 5.4623, 5.3158, 5.5109, 6.1302, 6.5551, 6.5802, 6.5987, 6.6694, 6.2502, 5.8818, 5.7005, 5.199, 5.6716, 5.6189, 5.7913, 5.5144, 5.5133, 5.5716, 6.0712, 6.0591, 6.212, 6.4706, 6.7534, 6.528, 6.8053, 6.3619, 6.2451, 6.0164, 6.1257, 5.7445, 5.547, 5.6996, 5.5066, 5.5283, 5.2827, 5.5242, 5.5242, 5.4275, 5.4576, 5.5975, 5.3129, 5.2347, 5.1565, 5.0019, 4.651, 4.623, 4.1023, 4.1848, 4.2854, 4.5934, 4.8565, 5.2375, 5.1253, 5.2087, 5.1093, 5.3006, 5.2585, 5.7254, 5.5676, 5.5227, 5.6286, 5.9372, 5.9675, 6.5251, 6.8819, 6.6359, 6.6737, 6.6788, 7.1806, 7.1072, 7.1822, 7.4351, 7.2563, 7.3991, 7.7736, 8.3792, 7.8764, 7.743, 7.1766, 7.2011, 7.3649, 7.2803, 7.0286, 7.1428, 7.4113, 7.3071, 7.4293, 7.013, 7.0309, 6.7933, 7.2112, 7.2112, 7.7713, 6.9893, 6.725, 6.3832, 6.248, 6.0309, 6.3198, 6.5277, 7.0251, 6.9404, 7.9638, 7.8728, 7.9237, 9.1968, 9.0309, 8.2492, 8.4865, 7.7997, 7.5319, 7.3966, 7.2526, 7.8176, 7.7327, 8.0728, 8.078, 7.7108, 7.9909, 8.0769, 7.8394, 7.8647, 7.88, 7.8716, 7.8183, 7.5479, 7.516, 7.5383, 6.7806, 7.3166, 6.3586, 6.6529, 6.7744, 6.2355, 6.7279, 6.8071, 6.7893],
    daily: [6.8071, 6.8071, 6.7606, 6.9267, 6.8321, 6.7893, 6.7893],
  },
];

/** The 12 global equity indices as 5-year weekly series, for the basket
 *  comparison. Same length and cadence as AI_STOCKS[].sparkline — enforced by
 *  patch-ai-stocks.mjs, which refuses to write a mismatch. */
export const AI_INDEX_SERIES: AIIndexSeries[] = [
  {
    symbol: "^GSPC",
    name: "S&P 500",
    region: "USA",
    flag: "🇺🇸",
    listingCurrency: "USD",
    series: [4662.85, 4397.94, 4431.85, 4500.53, 4418.64, 4348.87, 4384.65, 4328.87, 4204.31, 4463.12, 4543.06, 4545.86, 4488.28, 4392.59, 4271.78, 4131.93, 4123.34, 4023.89, 3901.36, 4158.24, 4108.54, 3900.86, 3674.84, 3911.74, 3825.33, 3899.38, 3863.16, 3961.63, 4130.29, 4145.19, 4280.15, 4228.48, 4057.66, 3924.26, 4067.36, 3873.33, 3693.23, 3585.62, 3639.66, 3583.07, 3752.75, 3901.06, 3770.55, 3992.93, 3965.34, 4026.12, 4071.7, 3934.38, 3852.36, 3844.82, 3839.5, 3895.08, 3999.09, 3972.61, 4070.56, 4136.48, 4090.46, 4079.09, 3970.04, 4045.64, 3861.59, 3916.64, 3970.99, 4109.31, 4105.02, 4137.64, 4133.52, 4169.48, 4136.25, 4124.08, 4191.98, 4205.45, 4282.37, 4298.86, 4409.59, 4348.33, 4450.38, 4398.95, 4505.42, 4536.34, 4582.23, 4478.03, 4464.05, 4369.71, 4405.71, 4515.77, 4457.49, 4450.32, 4320.06, 4288.05, 4308.5, 4327.78, 4224.16, 4117.37, 4358.34, 4415.24, 4514.02, 4559.34, 4594.63, 4604.37, 4719.19, 4754.63, 4769.83, 4697.24, 4783.83, 4839.81, 4890.97, 4958.61, 5026.61, 5005.57, 5088.8, 5137.08, 5123.69, 5117.09, 5234.18, 5254.35, 5204.34, 5123.41, 4967.23, 5099.96, 5127.79, 5222.68, 5303.27, 5304.72, 5277.51, 5346.99, 5431.6, 5464.62, 5460.48, 5567.19, 5615.35, 5505, 5459.1, 5346.56, 5344.16, 5554.25, 5634.61, 5648.4, 5408.42, 5626.02, 5702.55, 5738.17, 5751.07, 5815.03, 5864.67, 5808.12, 5728.8, 5995.54, 5870.62, 5969.34, 6032.38, 6090.27, 6051.09, 5930.85, 5970.84, 5942.47, 5827.04, 5996.66, 6101.24, 6040.53, 6025.99, 6114.63, 6013.13, 5954.5, 5770.2, 5638.94, 5667.56, 5580.94, 5074.08, 5363.36, 5282.7, 5525.21, 5686.67, 5659.91, 5958.38, 5802.82, 5911.69, 6000.36, 5976.97, 5967.84, 6173.07, 6279.35, 6259.75, 6296.79, 6388.64, 6238.01, 6389.45, 6449.8, 6466.91, 6460.26, 6481.5, 6584.29, 6664.36, 6643.7, 6715.79, 6552.51, 6664.01, 6791.69, 6840.2, 6728.8, 6734.11, 6602.99, 6849.09, 6870.4, 6827.41, 6834.5, 6929.94, 6858.47, 6966.28, 6940.01, 6915.61, 6939.03, 6932.3, 6836.17, 6909.51, 6878.88, 6740.02, 6632.19, 6506.48, 6368.85, 6582.69, 6816.89, 7126.06, 7165.08, 7230.12, 7398.93, 7408.5, 7473.47, 7580.06, 7383.74, 7431.46, 7500.58, 7354.02, 7483.24, 7575.39, 7457.69, 7411.98, 7489.72, 7757.64, 7785.76, 7674.37, 7711.76, 7718.6, 7656.98, 7650.5, 7743.41, 7722.72, 7811.54, 7659.44, 7623.68, 7580.07, 7376.86, 7561.67, 6910.39, 7297.49, 7297.07, 7066.17, 7301.33, 7430.93, 7265.61],
    daily: [7430.93, 7430.93, 7418.97, 7393.4, 7331.44, 7265.61, 7265.61],
  },
  {
    symbol: "^NDX",
    name: "NASDAQ 100",
    region: "USA",
    flag: "🇺🇸",
    listingCurrency: "USD",
    series: [15611.59, 14438.4, 14454.61, 14694.35, 14253.84, 14009.54, 14189.16, 13837.83, 13301.83, 14420.08, 14754.31, 14861.21, 14327.26, 13893.21, 13356.87, 12854.8, 12693.53, 12387.4, 11835.62, 12681.42, 12548.03, 11832.82, 11265.99, 12105.85, 11585.68, 12125.69, 11983.62, 12396.47, 12947.97, 13207.69, 13565.87, 13242.9, 12605.17, 12098.44, 12588.29, 11861.38, 11311.24, 10971.22, 11039.47, 10692.06, 11310.33, 11546.21, 10857.03, 11817.01, 11677.02, 11756.03, 11994.26, 11563.33, 11243.72, 10985.45, 10939.76, 11040.35, 11541.48, 11619.03, 12166.6, 12573.36, 12304.92, 12358.18, 11969.65, 12290.81, 11830.28, 12519.88, 12767.05, 13181.35, 13062.6, 13079.52, 13000.77, 13245.99, 13259.13, 13340.18, 13803.49, 14298.41, 14546.64, 14528.36, 15083.92, 14891.48, 15179.21, 15036.85, 15565.6, 15425.67, 15750.93, 15274.92, 15028.07, 14694.84, 14941.83, 15490.86, 15280.23, 15202.4, 14701.1, 14715.24, 14973.24, 14995.12, 14560.88, 14180.42, 15099.49, 15529.12, 15837.99, 15982.01, 15997.58, 16084.69, 16623.45, 16777.4, 16825.93, 16305.98, 16832.92, 17314, 17421.01, 17642.73, 17962.41, 17685.98, 17937.61, 18302.91, 18018.45, 17808.25, 18339.44, 18254.69, 18108.46, 18003.49, 17037.65, 17718.3, 17890.8, 18161.18, 18546.23, 18808.35, 18536.65, 19000.95, 19659.8, 19700.43, 19682.87, 20391.97, 20331.49, 19522.62, 19023.66, 18440.85, 18513.1, 19508.52, 19720.87, 19574.64, 18421.31, 19514.59, 19791.49, 20008.62, 20035.02, 20271.97, 20324.04, 20352.02, 20033.14, 21117.18, 20394.13, 20776.23, 20930.37, 21622.25, 21780.25, 21289.15, 21473.02, 21326.16, 20847.58, 21441.16, 21774.01, 21478.05, 21491.31, 22114.69, 21614.08, 20884.41, 20201.37, 19704.64, 19753.97, 19281.4, 17397.7, 18690.05, 18258.09, 19432.56, 20102.61, 20061.45, 21427.94, 20915.66, 21340.99, 21761.79, 21631.04, 21626.39, 22534.2, 22866.97, 22780.6, 23065.47, 23272.25, 22763.31, 23611.27, 23712.07, 23498.12, 23415.42, 23652.44, 24092.19, 24626.25, 24503.85, 24785.52, 24221.74, 24817.95, 25358.16, 25858.13, 25059.81, 25008.24, 24239.57, 25434.89, 25692.05, 25196.73, 25346.18, 25644.39, 25206.17, 25766.26, 25529.26, 25605.47, 25552.39, 25075.77, 24732.73, 25012.62, 24960.04, 24643.02, 24380.73, 23898.15, 23132.77, 24045.53, 25116.34, 26672.43, 27303.67, 27710.36, 29234.99, 29125.2, 29481.64, 30333.18, 28957.6, 29635.95, 30406.19, 29118.24, 29329.21, 29825.11, 28592.66, 28128.34, 28274.2, 29722.3, 30046.14, 29308.86, 29433.43, 29544.15, 29368.44, 29644.17, 30608.13, 30807.93, 30883.15, 29187.55, 28957.53, 28384.85, 26989.99, 27943.74, 25028.98, 26726.39, 26895.39, 26312.85, 27826.76, 28003.51, 27264.36],
    daily: [28003.51, 28003.51, 27924.63, 27755.77, 27555.18, 27264.36, 27264.36],
  },
  {
    symbol: "000001.SS",
    name: "Shanghai Composite",
    region: "China",
    flag: "🇨🇳",
    listingCurrency: "CNY",
    series: [553.82, 555.65, 527.96, 527.96, 545.12, 550.96, 545.52, 545.58, 523.63, 512.34, 504.57, 517.87, 511.32, 503.54, 478.64, 459.91, 451.05, 454.51, 468.79, 464.58, 477.99, 490.95, 494.79, 500.16, 505.75, 500.87, 477.86, 483.32, 482.26, 478.23, 485.93, 480.22, 472.56, 461.44, 468.92, 447.08, 436.42, 424.54, 424.54, 428.48, 421.15, 403.43, 420.61, 429.63, 432.81, 433.78, 448.08, 460.35, 454.36, 436.18, 443.66, 458.86, 474.24, 481.83, 481.83, 484.8, 480.95, 469.99, 473.02, 481.41, 463.85, 471.26, 478.95, 476.37, 484.03, 486.06, 480.39, 480.08, 482.86, 471, 466.74, 453.91, 455.39, 454.41, 459.74, 445.34, 441.55, 440.96, 452.83, 441.41, 456.7, 459.05, 442.05, 430.19, 421.09, 431.76, 425.33, 428.5, 428.72, 425.62, 425.62, 422.94, 408.01, 412.55, 414.38, 417.31, 421.82, 429.16, 428.48, 415.39, 416.38, 408.32, 418.59, 411.98, 405.74, 398.07, 410.98, 385.15, 403.59, 403.59, 417.73, 421.17, 423.51, 424.72, 423.44, 420.84, 424.38, 417.29, 423.57, 426.69, 428.98, 437, 437.03, 426.55, 426.74, 421.21, 418.2, 413.02, 408.33, 406, 409.56, 410.85, 399.84, 401.13, 398.98, 401.4, 399.53, 400.57, 390.03, 379.97, 387.27, 440.51, 475.94, 454.48, 457.89, 463.53, 459.65, 483.43, 460.73, 451.66, 459.27, 468.93, 466.71, 461.67, 465.95, 440.01, 432.14, 442.21, 446.41, 448.79, 453.31, 459.16, 465.73, 455.84, 465.14, 472.5, 464.26, 461.4, 459.86, 442.74, 448.14, 452.25, 451.1, 462.55, 467.28, 464.81, 464.69, 471.83, 469.5, 467.43, 477.74, 484.63, 489.24, 492.05, 502.36, 494.42, 506.21, 514.91, 532.84, 539.34, 533.86, 543.75, 537.06, 536.62, 545.38, 546.76, 539.06, 554.38, 556.24, 561.56, 561.09, 539.56, 549.56, 551.91, 551.06, 552.58, 563.98, 567.29, 590.02, 588.85, 593.2, 592.68, 586, 591.6, 591.6, 608.53, 597.97, 596.23, 573.5, 566.33, 563.55, 583.52, 593.95, 597.7, 601.41, 614.57, 609.48, 604.62, 600.13, 594.63, 595.01, 605.35, 593.12, 595.65, 588.35, 555.8, 563.19, 567.32, 583.81, 582.43, 580.92, 587.9, 584.93, 579.79, 583.22, 579.39, 573.21, 569.04, 555.42, 552.64, 540.31, 545.63, 544.85, 530.08, 541.19, 543.35, 543.43, 540.66, 533.29, 538.53],
    daily: [534.47, 533.29, 529.99, 531.3, 534.45, 538.53, 538.53],
  },
  {
    symbol: "^HSI",
    name: "Hang Seng",
    region: "Hong Kong",
    flag: "🇭🇰",
    listingCurrency: "HKD",
    series: [3130.93, 3206.46, 3023.35, 3153.23, 3194.57, 3119.3, 2916.07, 2802.76, 2627.43, 2738.76, 2736.01, 2813.51, 2791.05, 2745.09, 2630.92, 2687.68, 2548.28, 2534.93, 2639.85, 2636.88, 2686.5, 2778.28, 2684.99, 2766.97, 2786.11, 2768.5, 2585.81, 2625.84, 2567.87, 2573.66, 2572.5, 2520.94, 2570.64, 2478.6, 2466.84, 2390.33, 2284.81, 2194.1, 2259.91, 2113.19, 2065.49, 1893.55, 2058.81, 2208.38, 2298.93, 2250.6, 2400.58, 2556.69, 2501.45, 2513.45, 2537.9, 2687.27, 2784.06, 2815.48, 2898.4, 2761.27, 2699.52, 2639.81, 2550.08, 2620.27, 2461.27, 2486.69, 2537.22, 2598.88, 2590.03, 2603.77, 2557.81, 2534.37, 2555, 2504.5, 2484.97, 2394.27, 2419.71, 2474.22, 2561.87, 2412.48, 2413.18, 2348.43, 2482.14, 2441.26, 2552.44, 2502.43, 2439.41, 2292.66, 2310.76, 2342.9, 2320.92, 2322.45, 2308.84, 2274.73, 2232.89, 2276.83, 2194.89, 2224.79, 2257.53, 2203.03, 2237.04, 2251.7, 2154.9, 2091.07, 2150.94, 2092.36, 2182.26, 2117.44, 2077.9, 1957.31, 2040.34, 1986.36, 2013.29, 2089.5, 2138.17, 2119.14, 2091.12, 2137.66, 2109.69, 2114.32, 2136.1, 2133.47, 2071.65, 2254.96, 2364.5, 2426.85, 2506.46, 2383.16, 2312.8, 2351.93, 2297.18, 2309.92, 2269, 2279.34, 2343.06, 2230.18, 2180.35, 2168.55, 2192.79, 2235.52, 2258.89, 2307.22, 2237.68, 2226.09, 2342.66, 2652.18, 2927.98, 2734.22, 2676.25, 2649.9, 2637.9, 2667.38, 2496.5, 2470.83, 2495.45, 2552.93, 2568.62, 2538.06, 2586.24, 2540.93, 2449.76, 2514.74, 2576.15, 2596.88, 2714.13, 2904.51, 3019.43, 2949.97, 3117.61, 3083.01, 3047.85, 3012.6, 2935.56, 2696.05, 2756.48, 2833.19, 2901.17, 2941.2, 2990.88, 3014.91, 2970.22, 3032.36, 3044.05, 2997.7, 3093.85, 3047.52, 3075.26, 3163.11, 3234.23, 3122.05, 3167, 3225.44, 3242.83, 3217.5, 3258.62, 3388.05, 3413.23, 3357.22, 3487.44, 3378.22, 3248.97, 3366.03, 3334.56, 3374.89, 3419.44, 3240.19, 3324.32, 3352.08, 3338.06, 3301.7, 3319.95, 3383.09, 3366.5, 3442.81, 3430.86, 3508.68, 3399.15, 3398.85, 3379.87, 3404.01, 3294.1, 3253.43, 3226.78, 3188.45, 3204.82, 3305.61, 3344.22, 3316.77, 3289.12, 3369.22, 3314.85, 3268.61, 3214.79, 3186.24, 3154.59, 3053.6, 2891.98, 2977.25, 3085.21, 3132.74, 3183.64, 3300.41, 3272.19, 3200.74, 3316.07, 3263.98, 3271.79, 3163.5, 3154.61, 3125.21, 3055.2, 3085.25, 3082.22, 2947.01, 2969.07, 3123.2, 3013.35, 2857.57, 2896.05, 2843.02, 2837.66, 2808.69, 2896.52, 2904.14],
    daily: [2896.52, 2896.52, 2855.85, 2870.16, 2898.88, 2904.14, 2904.14],
  },
  {
    symbol: "^N225",
    name: "Nikkei 225",
    region: "Japan",
    flag: "🇯🇵",
    listingCurrency: "JPY",
    series: [246.45, 241.44, 231.62, 238.7, 239.58, 236.12, 229.09, 225.03, 216.59, 226.42, 230.08, 227.22, 217.46, 214.72, 211.09, 209.11, 207.19, 205.52, 209.17, 210.8, 213.69, 207, 196.06, 196.47, 191, 195.1, 192.77, 203.61, 206.86, 212.45, 214.65, 213.04, 209.73, 197.39, 196.13, 192.29, 188.16, 179.58, 186.96, 183.92, 179.06, 185.3, 183.3, 199.41, 198.7, 204.06, 205.53, 204.23, 199.83, 198.22, 196.32, 194.84, 202.21, 206.85, 210.96, 213.67, 210.4, 205.21, 203.92, 204.29, 206.34, 204.95, 209.26, 210.52, 209, 215.07, 213.17, 215.67, 212.03, 218.5, 222.25, 220.8, 227.2, 232.35, 240.3, 229.19, 229.24, 225, 234.59, 230.97, 235.91, 225.76, 225.94, 215.84, 216.51, 224.86, 221.32, 227.37, 219.46, 213.33, 208.77, 215.74, 208.67, 206.11, 212.19, 215.19, 222.85, 224.72, 225.89, 223.93, 231.73, 233.47, 236.61, 230.56, 245.28, 242.79, 242.01, 246.89, 247.2, 256.67, 260.04, 265.9, 268.41, 261.02, 269.65, 266.57, 257.73, 258, 239.75, 243.8, 245.57, 246.02, 249.63, 246.2, 245.22, 248.46, 247.03, 242.85, 246.34, 253.55, 260.37, 254.94, 245.08, 240.68, 237.19, 255.07, 262.41, 266.74, 253.79, 258.53, 264.07, 274.54, 263.11, 266.34, 259.71, 249.79, 250.39, 257.87, 246.97, 248.25, 252.74, 260.25, 258.67, 245.5, 255.35, 252.7, 247.97, 247.51, 255.72, 256.8, 256.54, 255.9, 259.54, 247.68, 249.06, 250.45, 253.55, 246.08, 231.01, 233.64, 244.7, 249.9, 253.22, 256.85, 259.27, 258.31, 264.05, 262.93, 264.22, 264.45, 277.49, 275.16, 270.49, 268.25, 282.01, 270.6, 284.81, 293.71, 287.31, 291.02, 289.93, 304.08, 304.47, 302.65, 311.04, 314.38, 316.96, 323.06, 340.55, 328.72, 325.78, 308.99, 321.56, 325.46, 326.78, 318.2, 325.14, 322.66, 331.08, 340.09, 339.73, 348.15, 346.04, 372.61, 366.24, 377.59, 353.07, 338.05, 334.01, 334.2, 333.08, 357.76, 367.32, 373.82, 379.12, 399.89, 387.73, 398.31, 416.46, 416.2, 412.29, 441.75, 428.67, 431.99, 422.25, 395.02, 394.37, 401.8, 414.16, 431.01, 415.5, 416.8, 417.71, 414.36, 416.44, 417.88, 432.54, 436.73, 413.07, 400.61, 401.07, 364.67, 382.44, 353.38, 368.6, 372.48, 356.3, 373.86, 372.34, 375.21],
    daily: [374.61, 372.34, 370.26, 373.69, 375.21, 375.21, 375.21],
  },
  {
    symbol: "^NSEI",
    name: "NIFTY 50",
    region: "India",
    flag: "🇮🇳",
    listingCurrency: "INR",
    series: [246.79, 236.62, 227.39, 234.66, 230.01, 230.16, 220.91, 214.06, 217.93, 227.39, 224.74, 232.78, 234.27, 229.49, 225.1, 223.3, 214.41, 203.79, 210.1, 210.65, 214.38, 208.2, 196.13, 200.91, 199.49, 204.75, 200.92, 209.58, 215.63, 219.79, 222.3, 222.63, 219.81, 220.02, 223.74, 219.55, 213.75, 209.8, 210.26, 209.09, 212.21, 215.75, 219.12, 227.99, 224.57, 226.72, 230.35, 224.8, 220.49, 214.86, 218.57, 216.1, 221.37, 221.91, 216.15, 217.61, 216.36, 216.99, 211.4, 213.64, 212.3, 206.97, 205.98, 211.45, 214.75, 217.52, 214.56, 220.94, 221.12, 223.08, 220.05, 223.58, 225.27, 225.04, 229.83, 227.85, 233.8, 233.56, 238.5, 240.55, 238.5, 235.76, 234.64, 232.38, 233.13, 235.06, 238.1, 243.2, 237.35, 236.06, 236.15, 237.21, 235.11, 228.71, 231.01, 233.14, 237.39, 237.51, 243.16, 251.57, 257.59, 256.81, 264.04, 260.82, 263.55, 260.01, 256.96, 263.53, 262.49, 265.52, 268.04, 269.43, 271.6, 265.45, 265.5, 267.82, 269.7, 270.18, 265.09, 269.14, 269.47, 264.26, 269.15, 275.64, 270.41, 279.01, 280.95, 281.11, 287.72, 291.33, 293.37, 293.17, 296.58, 295.16, 290.13, 292.34, 295.72, 300.8, 295.92, 302.1, 308.45, 313.08, 297.76, 297.38, 295.69, 287.59, 289.02, 286.43, 278.75, 282.97, 285.67, 291.41, 291.94, 276.59, 279.3, 279.76, 272.71, 267.92, 267.15, 271.31, 268.99, 264.3, 263.69, 253.35, 258.84, 256.44, 270.46, 274.45, 268.57, 264.65, 278.57, 281.96, 287.46, 278.9, 292.82, 289.07, 289.95, 291.15, 288.47, 290.04, 299.27, 298.42, 293.34, 290.17, 287.36, 280.78, 278.65, 281.66, 284.9, 278.87, 280.53, 284.52, 287.13, 277.73, 280.59, 284.54, 292.19, 293.86, 290.2, 287.49, 291.73, 293.92, 293.21, 291.49, 288.6, 287.7, 289.02, 292.66, 285.67, 284.35, 273.58, 275.88, 284.49, 281.25, 280.88, 276.67, 266.38, 250.58, 248.32, 241.97, 245.17, 260.09, 261.73, 253.93, 252.83, 256.5, 247.03, 246.63, 245.17, 243.94, 246.69, 254.54, 254.72, 254.07, 253.77, 251.77, 245.34, 254.83, 257.79, 255.41, 253.23, 253.23, 252.9, 244.51, 243.7, 240.64, 233.74, 232.59, 244.87, 238.62, 242.28, 264.99, 267.4, 276.55, 276.98, 278.58, 279.49, 278.76, 272.27, 269.8],
    daily: [272.27, 272.27, 273.49, 270.32, 268.01, 270.17, 269.8],
  },
  {
    symbol: "^GDAXI",
    name: "DAX",
    region: "Germany",
    flag: "🇩🇪",
    listingCurrency: "EUR",
    series: [18197.61, 17653.84, 17076.08, 17267.49, 17608.59, 17098.04, 16301.74, 14491.52, 15009.92, 15997.84, 15750.04, 15995.66, 15518.98, 15433.74, 15323.2, 14808.7, 14412.35, 14560.4, 14791.45, 15522.2, 15546.14, 14613.97, 13844.08, 13800.42, 13425.08, 13236.28, 12897.74, 13546.69, 13743.39, 13910.28, 14232.8, 13666.29, 12934.22, 12988.06, 13103.94, 12726.37, 12089.55, 11907.88, 12014.1, 12128.53, 12449.42, 13200.69, 13122.86, 14498.3, 14953.9, 15134.82, 15297.15, 15174.99, 14783.01, 14782.03, 14843.6, 15372.98, 16384.32, 16287.18, 16505.1, 16877.24, 16444.28, 16512.72, 16119.36, 16512.68, 16330.04, 15675.17, 16206.25, 17042.7, 17006.91, 17474.57, 17423.65, 17565.65, 17593.72, 17365.39, 17537.37, 17141.91, 17272.39, 17198.26, 17904.98, 17347.88, 17549.59, 16993.1, 18075.48, 18016.73, 18081.74, 17469.81, 17386.33, 16936.46, 16881.02, 17177.43, 16838.69, 16906.21, 16586.48, 16252, 16062.28, 16001.79, 15666.39, 15516.46, 16129.61, 16251.4, 17278.27, 17482.27, 17860.28, 18086.79, 18415.87, 18387.13, 18541.04, 18166.33, 18344.36, 18010.56, 18398.1, 18397.96, 18242.12, 18442.14, 18857.6, 19162.69, 19507.15, 19521.19, 19775.95, 19996.64, 19696.39, 19233.59, 18879.97, 19486.06, 19321.24, 20246.82, 20327.58, 20212.55, 20043.28, 20217.09, 19332.07, 19446.61, 19527.38, 19973.24, 20384.44, 19810.24, 19985.41, 19052.22, 19345.8, 20104.68, 20714.72, 20949.73, 20335.45, 20714.97, 20895.2, 21766.03, 21101.05, 21183.08, 21288.03, 21067.68, 20961.21, 20743.44, 20229.15, 20229.48, 20731.44, 21578.32, 21373.27, 20610.44, 20830.02, 20439.97, 20816.38, 21534.57, 22284.99, 22595.42, 22627.38, 23552.81, 23403.19, 23442.48, 24821.93, 24953.67, 24852.82, 24260.69, 22796.19, 22936.83, 24167.87, 25293.91, 26079.83, 26376.17, 26602.16, 26658.52, 27305.24, 27837.93, 27279.43, 26882.97, 28100.16, 28001.38, 28385.38, 28213.43, 28470.41, 26761.22, 28214.13, 28381.86, 28292.99, 27921.51, 27506.8, 27809.18, 27873.38, 27686.77, 28584.43, 28038.75, 27881.31, 28162.02, 27725.66, 27221.45, 27773.12, 26635.45, 27650.32, 27975.48, 28393.56, 28479.77, 28638.4, 28834.87, 29449.68, 29367.46, 29269.82, 29362.48, 29116.61, 29570.1, 29729.65, 29843.09, 27384.62, 27015.18, 25910.79, 25724.12, 26853.13, 27829.81, 29105.98, 28192.01, 28384.92, 28553.06, 27931.35, 28923.37, 29254.1, 28751.82, 28517.7, 28630.15, 28030.7, 29446.92, 28660.22, 28418.21, 28554.69, 29533.92, 30332.43, 30499.84, 30548, 30970.96, 30287.57, 29684.98, 29039.06, 28901.7, 28384.74, 28130.42, 28731.02, 28257.48, 28872, 28991.77, 29559.26, 27207.96, 27914.46, 28024.49, 27244.51, 27168.34, 28154.83, 28257.93],
    daily: [28154.83, 28154.83, 28302.14, 28284.02, 28257.93, 28257.93, 28257.93],
  },
  {
    symbol: "^FTSE",
    name: "FTSE 100",
    region: "UK",
    flag: "🇬🇧",
    listingCurrency: "GBP",
    series: [10344.21, 10190.23, 9995.85, 10221.11, 10382.03, 10232.61, 10015.91, 9328.45, 9376.16, 9744.89, 9874.9, 9910.07, 10023.66, 9992.91, 9797.96, 9403.48, 9134.51, 9054.76, 9209.53, 9570.88, 9498.29, 9141.73, 8668.52, 8838.54, 8717.76, 8655.63, 8476, 8728.89, 9036.84, 9045.56, 9148.22, 9009.7, 8782.04, 8409.02, 8469.64, 8287.94, 7905.88, 7699.99, 7803.52, 7753.12, 7821.02, 8151.4, 8193.84, 8558.86, 8759.31, 9068.96, 9263.34, 9148.37, 8937.23, 8997.44, 8984.01, 9171.86, 9583.74, 9630.31, 9640.7, 9658.37, 9551.07, 9585.53, 9468.45, 9498.03, 9238.03, 8883.53, 9095.1, 9453.6, 9648.42, 9859.79, 9845.86, 9836.28, 9787.84, 9699.55, 9628.13, 9395.42, 9528.9, 9498, 9771.77, 9511.78, 9500.71, 9247.29, 9760.54, 9864.97, 9843.92, 9619.15, 9533.23, 9259.72, 9241.41, 9459.63, 9329.09, 9563.58, 9446.76, 9285.53, 9134.19, 9258.77, 8984.11, 8849.52, 9043.55, 8992.46, 9316.56, 9385.36, 9510.9, 9510.77, 9676.12, 9764.27, 9847.45, 9753.55, 9742.91, 9483.98, 9702.88, 9707.71, 9557.02, 9716.14, 9759.01, 9699.51, 9816.35, 9849.22, 10042.04, 10033.56, 9999.91, 10038.29, 9820.65, 10182.13, 10300.22, 10563.91, 10670.21, 10558.41, 10534.93, 10548.58, 10391.45, 10429.32, 10324.11, 10464.69, 10665.83, 10563.01, 10652.74, 10405.54, 10412.25, 10687.98, 10907.54, 11028.81, 10781.16, 10864.5, 10930.92, 11161.37, 10872.64, 10781.12, 10878.95, 10701.47, 10546.73, 10479.83, 10214.85, 10397.68, 10522.22, 10601.22, 10522.56, 10104.11, 10211.5, 10181.49, 10145.13, 10407.73, 10503.79, 10776.49, 10821.25, 10971.03, 10971.81, 11099.25, 11184.32, 11186.08, 11213.15, 11215.03, 10542.92, 10347.15, 10952.05, 11214.42, 11421.51, 11322.61, 11556.51, 11698.87, 11841.86, 12001.49, 12061.32, 11825.42, 12076.28, 12059.4, 12141.63, 12078.69, 12321.56, 11979.5, 12235.11, 12365.57, 12508.76, 12413.09, 12379.94, 12603.59, 12494.17, 12382.71, 12762.61, 12543.24, 12577.78, 12855.14, 12787.1, 12723.86, 12755.51, 12482.6, 12871.08, 12878.17, 12920.46, 13248.06, 13338.87, 13407.75, 13605.44, 13696.19, 13694.9, 14115.01, 14020.82, 14228.28, 14385.77, 14719.98, 13737.79, 13701.28, 13316.01, 13292.17, 13883.04, 14236.5, 14429.13, 13976.89, 14097.67, 13871.63, 13653.03, 14058.91, 13994.76, 13921.25, 14046.55, 13681.65, 13857.86, 14244.4, 14082.77, 14288.18, 14292.83, 14629.49, 14667.79, 14502.66, 14757.62, 14717.93, 14656.43, 14387.96, 14238.43, 14129.28, 13809.4, 13959.47, 14443.72, 14329.33, 14355.01, 14362.86, 14425.63, 13539.62, 14023.31, 14231.65, 13928.59, 13646.73, 13946.19, 13920.48],
    daily: [13946.19, 13946.19, 13946.19, 13986.03, 13940.2, 13920.48, 13920.48],
  },
  {
    symbol: "^FCHI",
    name: "CAC 40",
    region: "France",
    flag: "🇫🇷",
    listingCurrency: "EUR",
    series: [8183.82, 7997.23, 7764.89, 7949.43, 8004.11, 7876.55, 7556.44, 6708.35, 6895, 7348.15, 7215.33, 7401.11, 7114.54, 7180.13, 7131.08, 6863.2, 6596.15, 6604.2, 6649.15, 6993.32, 6972.39, 6570.35, 6204.35, 6389.23, 6214.37, 6135.59, 6051.49, 6354.26, 6572.52, 6632.73, 6761.44, 6554.23, 6256.24, 6138.11, 6219.79, 6070.2, 5691.77, 5664.12, 5743.17, 5784.42, 5901.95, 6252.85, 6255.79, 6721.39, 6884.81, 6986.42, 7098.52, 7051.36, 6865.96, 6897.36, 6901.52, 7219.24, 7627.69, 7579.37, 7732.01, 7888.7, 7658.96, 7836.9, 7617.1, 7788.81, 7642.86, 7350.71, 7600.9, 7984.81, 7986.43, 8312.64, 8312.67, 8264.66, 8193.27, 8091.19, 8072.88, 7849.41, 7823.84, 7777.73, 8087.58, 7850.32, 8042.41, 7745.29, 8276.79, 8277.95, 8208.23, 8011.16, 8060.74, 7790.72, 7807.34, 7912.69, 7746.04, 7848.97, 7660.13, 7536.37, 7446.08, 7379.44, 7215.99, 7178.95, 7483.81, 7515.35, 7851.51, 7953.76, 8001.47, 8122.76, 8351.74, 8330.38, 8348.94, 8123.72, 8197.95, 8019.71, 8280.79, 8256.32, 8241.93, 8369.35, 8624.47, 8572.85, 8790.79, 8885.59, 8854.91, 8873.26, 8736.09, 8593.1, 8539.2, 8678.37, 8540.91, 8864.47, 8876.27, 8752.83, 8660.6, 8717.51, 8057.64, 8167.46, 8009.29, 8297.88, 8398.46, 8213.8, 8157.65, 7822.95, 7935.41, 8174.36, 8423.52, 8455.44, 8169.22, 8269.91, 8371.76, 8709.02, 8322.33, 8285.56, 8244.58, 8115.45, 8065.65, 7922.22, 7654.98, 7595.52, 7642.45, 7861.79, 7760.82, 7539.96, 7666.64, 7477.53, 7652.19, 7942.55, 8257.42, 8266.01, 8280.57, 8556.12, 8562.69, 8432.13, 8760.68, 8715.21, 8731.99, 8550.16, 8034.27, 7998.47, 8303.54, 8570.16, 8777.92, 8691.76, 8827.33, 8725.83, 8820.39, 8939.57, 8914.42, 8737.81, 8993.12, 9059.66, 9162.42, 9086.41, 9210.44, 8620.54, 9041.23, 9231.89, 9255.24, 8999.36, 8946.42, 9182.72, 9260.22, 9179.39, 9475.7, 9158.31, 9563.49, 9556.57, 9398.08, 9181.83, 9503.42, 9207.63, 9422.22, 9447.83, 9472.1, 9558.04, 9558.59, 9629.75, 9748.41, 9587.81, 9571.84, 9723.99, 9744.82, 9864.75, 10022, 10127.89, 9278.9, 9115.4, 8874.92, 8884.27, 9228.87, 9656.51, 9927.1, 9531.5, 9481.95, 9517.33, 9274.33, 9431.44, 9535.91, 9543.55, 9666.92, 9649.41, 9526.64, 9718.51, 9534.28, 9543.48, 9525, 9806.11, 10043.71, 9962.86, 9916.47, 9792.73, 9626.81, 9496.67, 9255.46, 9188.3, 8884.23, 8749.89, 8921.97, 8733.46, 8912.05, 9138.68, 9247.82, 8696.52, 8948.97, 9026.17, 8857.39, 8699.79, 8947.69, 8878.21],
    daily: [8947.69, 8947.69, 8987.89, 8963.48, 8933.9, 8878.21, 8878.21],
  },
  {
    symbol: "^GSPTSE",
    name: "S&P/TSX Composite",
    region: "Canada",
    flag: "🇨🇦",
    listingCurrency: "CAD",
    series: [17075.42, 16496.72, 16273.57, 16777.93, 16924.91, 16535.64, 16476.83, 16891.79, 16825, 17272.95, 17576.04, 17564.51, 17378.98, 17392.45, 16829.16, 16214.49, 16085.84, 15433.96, 15755.25, 16244.11, 16540.2, 15961.02, 14613.86, 14678.34, 14640.19, 14671.37, 14033.03, 14740.57, 15376.67, 15244.6, 15811.3, 15533.52, 15360.89, 14660.25, 15116.28, 14634.18, 13719, 13488.02, 13523.83, 13318.51, 13689.91, 14354.53, 14153.13, 15085.7, 14999.1, 15284.11, 15247.44, 14669.47, 14235.62, 14304.45, 14304.09, 14612.57, 15221.37, 15228.39, 15555.98, 15588.29, 15326.46, 15226.9, 14929.41, 15139.32, 14297.52, 14131.9, 14217.03, 14864.7, 15011.33, 15427.21, 15350.13, 15174.23, 15190.42, 15133.48, 15077.46, 14600.9, 14895.93, 14887.07, 15107.81, 14771.3, 15211.55, 14837.57, 15452.51, 15596.77, 15513.27, 15157.37, 15178.8, 14631.31, 14599.32, 15207.89, 14670.73, 15259.05, 14676.31, 14484.69, 14042.41, 14223.32, 13937.43, 13564.07, 14421.26, 14235.17, 14671.07, 14679.15, 15087.15, 14951.17, 15312.3, 15719.18, 15842.05, 15677.72, 15687.86, 15502.14, 15674.26, 15755.14, 15608.92, 15785.46, 15883.51, 15878.06, 16159.31, 16139.52, 16252.01, 16316.06, 16437.96, 16000.7, 15837.7, 16085.22, 16059.62, 16310.3, 16500.96, 16254.54, 16274.66, 16100.88, 15747.84, 15751.1, 15968.55, 16201.74, 16641.83, 16559.92, 16509.38, 16013.43, 16243.65, 16787, 17117.85, 17307.46, 16874.99, 17360.82, 17597.82, 17777.78, 17834.69, 17802.8, 17992.93, 17659.11, 17405.71, 17854.52, 17701.31, 18200.5, 18310.58, 18323.15, 17777.27, 17079.31, 17207.29, 17408.53, 17197.88, 17413.34, 17713.03, 17617.54, 17784.65, 17955.91, 17739.14, 17581.26, 17324.63, 17020.48, 17432.82, 17305.05, 16471.49, 16907.61, 17455.5, 17831.22, 18077.85, 18210.85, 18611.58, 18675.13, 18959.63, 19338.32, 19493.55, 19347.67, 19564.69, 19929.93, 19788.16, 19885.12, 20156.3, 19499.46, 20213.87, 20202.2, 20382.94, 20774.48, 21028.3, 21168.45, 21584.13, 21348.04, 21826.46, 21293.48, 21435.64, 21701.56, 21644, 21196.59, 21607, 21403.93, 22374.73, 22429.85, 22886.24, 23049.87, 23382.27, 23245.41, 23523.27, 23790.07, 24045.82, 23661.06, 23680.37, 24299.78, 24708.11, 25110.05, 24201.86, 23870.65, 22799.84, 23073.15, 23859.36, 24377.15, 25069.56, 24750.41, 24957.44, 24945.87, 24653.26, 25022.97, 25226.26, 24747.23, 25004.94, 24729.26, 24632.76, 24839.01, 24928.9, 25122.1, 25111.36, 25141.39, 25961.17, 26373.26, 26572.19, 26389.85, 26479.42, 25801.75, 25593.95, 25308.14, 24966.03, 25074.07, 25488.33, 25558.25, 25467.6, 25532.27, 25317.93, 23139.33, 24457.12, 24843.1, 24094.01, 24113.78, 24682.25, 24385.14],
    daily: [24682.25, 24682.25, 24682.25, 24762.82, 24508.27, 24385.14, 24385.14],
  },
  {
    symbol: "^KS11",
    name: "KOSPI",
    region: "South Korea",
    flag: "🇰🇷",
    listingCurrency: "KRW",
    series: [2.4624, 2.3769, 2.2131, 2.2913, 2.291, 2.2897, 2.2195, 2.25, 2.1661, 2.2366, 2.2422, 2.2559, 2.2086, 2.1917, 2.1768, 2.1183, 2.0844, 2.0176, 2.0888, 2.0955, 2.1523, 2.0537, 1.8949, 1.8207, 1.7903, 1.8114, 1.771, 1.8312, 1.8928, 1.9129, 1.9344, 1.8786, 1.8592, 1.778, 1.7349, 1.7037, 1.6314, 1.5072, 1.5853, 1.5469, 1.5473, 1.5967, 1.6496, 1.8402, 1.8205, 1.8498, 1.8679, 1.8145, 1.7918, 1.7933, 1.755, 1.7972, 1.9256, 1.9439, 2.0165, 2.025, 1.9531, 1.9017, 1.8671, 1.855, 1.8065, 1.8405, 1.8775, 1.9104, 1.8896, 1.9759, 1.9223, 1.8677, 1.873, 1.8614, 1.9013, 1.9226, 1.9815, 2.0374, 2.0675, 1.9797, 1.9381, 1.9299, 2.0747, 2.0414, 2.0316, 2.0077, 1.9656, 1.8703, 1.8989, 1.9354, 1.9098, 1.9602, 1.8701, 1.8209, 1.7895, 1.8216, 1.7512, 1.7054, 1.7758, 1.8322, 1.911, 1.9202, 1.9319, 1.918, 1.9843, 2.0125, 2.0508, 1.9661, 1.9246, 1.8486, 1.8552, 1.968, 1.9737, 1.9951, 2.0101, 1.9817, 2.0288, 2.0174, 2.0593, 2.0348, 2.0085, 1.9606, 1.879, 1.9365, 1.9614, 1.9977, 2.0242, 1.9652, 1.9166, 1.9943, 2.008, 2.0004, 2.0172, 2.0737, 2.0835, 2.018, 1.9776, 1.9549, 1.8842, 1.9782, 2.0169, 2.0064, 1.909, 1.9281, 1.9534, 2.0177, 1.9257, 1.924, 1.8932, 1.8769, 1.8518, 1.8666, 1.7253, 1.7871, 1.7627, 1.7344, 1.747, 1.6725, 1.6393, 1.6593, 1.7288, 1.7364, 1.7691, 1.7462, 1.7487, 1.8009, 1.8541, 1.7469, 1.7722, 1.766, 1.8032, 1.7498, 1.6995, 1.6754, 1.756, 1.7806, 1.7837, 1.8359, 1.8803, 1.8765, 1.9685, 2.066, 2.1445, 2.1979, 2.259, 2.2506, 2.3136, 2.291, 2.3295, 2.2417, 2.3177, 2.3395, 2.264, 2.3013, 2.3024, 2.4437, 2.4844, 2.4033, 2.5319, 2.54, 2.648, 2.7451, 2.8844, 2.7307, 2.7314, 2.6155, 2.6869, 2.7846, 2.8332, 2.727, 2.8549, 2.9853, 3.1628, 3.2956, 3.4102, 3.6566, 3.4604, 3.8219, 4.0121, 4.3595, 3.7748, 3.7313, 3.8804, 3.6058, 3.563, 3.9768, 4.1896, 4.3756, 4.4366, 5.154, 5.0177, 5.2165, 5.6686, 5.323, 5.3537, 5.8875, 5.4389, 5.2449, 4.9644, 4.5893, 4.539, 4.6427, 4.4005, 4.925, 4.9705, 4.9179, 4.9337, 5.1254, 4.9975, 5.2437, 5.1476, 4.9481, 4.2269, 4.1858, 4.2831, 3.7304, 3.9666, 3.6485, 3.6588, 3.9818, 3.8195, 3.8321, 3.9262, 3.8915],
    daily: [3.9262, 3.9262, 3.8546, 3.9176, 3.8915, 3.8915, 3.8915],
  },
  {
    symbol: "^TWII",
    name: "TAIEX",
    region: "Taiwan",
    flag: "🇹🇼",
    listingCurrency: "TWD",
    series: [667.61, 648.16, 638.11, 638.11, 658.04, 654.98, 628.93, 632.31, 610.05, 619.51, 616.96, 615.94, 600.18, 587.04, 581.28, 563.35, 554.21, 530.91, 545.42, 554.91, 568.26, 556.35, 526.71, 516.78, 483.65, 486.17, 486.34, 500.31, 501.42, 502.01, 510.5, 514.08, 506.11, 480.32, 472.75, 466.39, 447.66, 424.42, 434.46, 412.2, 399.43, 399.1, 405.19, 446.07, 467.53, 478.07, 489.43, 482.73, 471.55, 464.27, 460.81, 469.36, 488.83, 492.36, 492.36, 528.13, 519.5, 511.67, 511.96, 510.05, 503.87, 505.84, 528.06, 522.8, 519.05, 523.12, 510.58, 508.68, 510.19, 505, 527.04, 536.58, 546.28, 551.02, 564.01, 555.75, 543.61, 531.95, 558.3, 548.71, 552.56, 532.35, 523.01, 513.58, 518.06, 523.3, 517.49, 530.95, 508.57, 507.47, 513, 521.69, 508.24, 498.61, 513.31, 517.24, 540.53, 546.83, 555.82, 553.15, 566.76, 564.12, 584.1, 564.15, 566.87, 559.89, 574.65, 578.21, 577.67, 595.19, 600.53, 598.96, 629.41, 624.33, 634.46, 633.84, 634.78, 643.5, 602.39, 618.5, 628.53, 640.37, 661.77, 669.3, 654.41, 678.64, 696.76, 719.01, 708.21, 724.67, 738.48, 700.67, 677.61, 661.38, 662.41, 688.89, 691.68, 698.98, 669.7, 681.63, 697.54, 725.45, 696.57, 711.33, 732.42, 730.01, 714.94, 735.28, 698.98, 704.63, 685.12, 717.55, 709.06, 689.86, 711.33, 696.94, 700.92, 704.81, 721.99, 721.99, 715.89, 709.87, 725.84, 703.91, 687.08, 666.34, 673.26, 652.43, 641.45, 595.64, 599, 612.68, 647.36, 690.97, 724.09, 720.61, 712.76, 723.34, 747.6, 745.51, 783.51, 779.73, 778, 795.26, 794.95, 783.6, 805.86, 809.02, 778.75, 794.72, 798.03, 841.02, 849.48, 837.01, 878.45, 894.41, 891.89, 895.5, 918.73, 892.59, 880.24, 843.16, 882.22, 892.11, 904.36, 878.86, 904.52, 937.59, 960.19, 995.07, 1011.95, 1022.39, 1004.24, 1067.57, 1067.57, 1132.57, 1053.08, 1047.17, 1054.77, 1037.04, 1017.82, 1116.37, 1166.24, 1234.77, 1230.82, 1325.3, 1304.39, 1339.68, 1423.53, 1430.69, 1398.68, 1468.63, 1398.99, 1465.06, 1412.51, 1322.55, 1351.58, 1331.06, 1373.19, 1426.06, 1420.44, 1463.36, 1468.7, 1459.93, 1481.29, 1510.71, 1520.24, 1548.39, 1457.34, 1422.53, 1388.28, 1199.11, 1325.94, 1091.05, 1194.12, 1244.41, 1114.35, 1162.27, 1150.86, 1174.45],
    daily: [1150.86, 1150.86, 1148.11, 1172.83, 1183.9, 1174.45, 1174.45],
  },
];

/** Latest close date across the AI universe, ISO yyyy-mm-dd. */
export const AI_STOCKS_ASOF = "2026-12-31";

/** Weekly points each 5-year series carries — the window maths in
 *  chart-window.ts counts weeks back from the last point. */
export const AI_SERIES_POINTS = 260;

/** Shared dates for AI stocks and comparison indices. Closed markets carry
 *  forward the last available USD close on each date. */
export const AI_DAILY_DATES: string[] = ["2026-12-24","2026-12-25","2026-12-28","2026-12-29","2026-12-30","2026-12-31","2027-01-01"];
/* AI_STOCKS:END */
