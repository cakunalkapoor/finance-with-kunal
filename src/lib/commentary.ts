import type { EconomicIndicator } from "@/types";

/** Editorial review date; market observations keep DATA_UPDATED_AT and their own dates. */
export const COMMENTARY_REVIEWED_AT = "Dec 6, 2026";

/** Interpretation of the sourced observations shown beside each economic chart. */
export const ECONOMIC_CONTEXT: Record<string, string> = {
  "opec-basket": "OPEC’s daily feed returned HTTP 403 on December 6. The latest verified physical-crude basket assessment dates to October 22.",
  "us-gdp": "The second estimate raised Q3 growth to a 4.3% annualized pace from an initial 3.4%, mainly because investment and consumer spending were revised higher. Real GDP grew at a 2.2% annualized pace in Q2.",
  "ea-gdp": "Eurostat reports euro-area real GDP growth of 0.4% quarter over quarter in Q3. The series uses the EA21 aggregate and reports quarterly growth.",
  "china-gdp": "Q3 annual growth strengthened modestly. The November manufacturing survey stayed below 50 and covers a more recent period than the GDP report.",
  "india-gdp": "The November release attributed much of July–September growth to the secondary and services sectors. The 7.9% headline compares output with the same quarter a year earlier.",
  "us-jobless-claims": "Initial claims fell to 181,000 in the week ending November 28 from a revised 191,000. The four-week average was 194,000.",
  "us-unemployment": "The household survey put labour-force participation at 61.8% in November and the employment-to-population ratio at 59.3%.",
  "china-mfg-pmi": "The production index improved to 50.5 in November, while new orders stayed below 50 at 49.4.",
  "india-mfg-pmi": "New orders grew at their fastest pace since February. The final reading came in below the 56.0 flash estimate.",
  "taiwan-mfg-pmi": "Firms reported stronger domestic and export orders in November. This reading comes from the S&P Global survey. Taiwan’s CIER publishes a separate PMI.",
  "south-korea-mfg-pmi": "Manufacturers reported faster production growth, supported by orders for semiconductors, related electronics and automobiles.",
  "india-services-pmi": "Activity and new business expanded faster in November. The final reading was revised up from a flash estimate of 55.3.",
  "us-cpi": "The November 10 release reports a 0.4% monthly CPI rise in October. Its annual comparison is unavailable because October 2025 data were not collected. This annual-rate chart retains September’s adjusted-index calculation and does not estimate a missing October rate.",
  "ea-hicp": "Eurostat’s November flash estimate eased to 3.7% year over year from 4.0% in October. November’s full HICP release is due December 17.",
  "us-ppi": "October producer prices rose 0.3% month over month and 6.5% over 12 months in the BLS headline. This chart separately calculates 6.52% annual growth in the seasonally adjusted index. Price increases at producers do not automatically pass through to consumers.",
  "brent-oil": "Brent futures fell 3.99% over the week ended December 4 to $91.63 per barrel. WTI rose 0.08% to $83.15.",
  "natural-gas": "Henry Hub futures rose 2.66% over the week ended December 4 to $3.584 per MMBtu.",
  "us-payrolls": "The December 4 release revised September and October payroll gains down by a combined 78,000.",
  "ca-unemployment": "Statistics Canada reported that about 57,000 fewer people were looking for work in November.",
  "ca-payrolls": "Full-time employment rose by about 47,000 while part-time employment fell by about 23,000. The employment rate held at 60.5%.",
  "us-fed-funds": "The card shows November’s 3.88% monthly average. Markets dates the daily effective rate separately. The Fed held its 3.75–4.00% target range on October 28.",
  "ca-policy-rate": "The October 28 decision raised the overnight target by 25 basis points to 2.50%. The increase came despite weaker employment as inflation remained elevated. The policy target is an anchor for financing conditions, not the interest rate every household or firm pays.",
  "us-trade-balance": "The September goods-and-services deficit narrowed from the revised August figure. Nominal trade balances combine price and volume effects; a narrower deficit alone cannot establish stronger domestic demand.",
  "ca-trade-balance": "September’s merchandise surplus increased from the revised August reading. This goods-only measure excludes services and differs in coverage from the US goods-and-services balance.",
  "us-tax-receipts": "The higher annualised revenue pace is a fiscal inflow measure. A judgement about the deficit also requires expenditure data; this is neither one quarter's cash collected nor the budget balance.",
  "ca-tax-receipts": "The increase strengthens the reported federal revenue side. The series is total government revenue at an annualised pace, so it is broader than taxes alone and cannot establish an improvement in the budget balance.",
  "ca-gdp": "Statistics Canada reported 0.5% real growth in Q3, rounded from 0.54% in the source series. Domestic demand supported the expansion. This is ordinary quarter-over-quarter growth.",
  "ca-gdp-monthly": "Statistics Canada reported a 0.3% decline in real GDP by industry in September, rounded from 0.28% in the source series. Oil and gas extraction contributed to the decline.",
  "ca-cpi": "Headline inflation held steady in October. Gasoline prices rose 30.9% from a year earlier, partly because of the low comparison base in October 2025.",
  "us-retail-sales": "Faster nominal sales growth supports the spending picture. Because these figures include price changes, the increase cannot be read as the same-sized gain in the volume of goods and services purchased.",
  "ca-retail-sales": "Gasoline stations and fuel vendors led September’s nominal increase. Statistics Canada’s separate October advance estimate points to a 1.5% monthly decline and is subject to revision.",
  "us-mfg-pmi": "Output and new orders expanded more slowly in November. The final index was below the 54.5 flash estimate.",
  "us-services-pmi": "The index stayed above 50, with the weakest pace of services expansion since June. New business growth also slowed.",
  "ca-mfg-pmi": "The headline moved just above 50 in November, while respondents reported a second consecutive monthly drop in output.",
  "ca-services-pmi": "The November survey marked a sixth consecutive monthly decline in services activity. New business also contracted.",
};

export function economicCommentary(indicator: Pick<EconomicIndicator, "id" | "description">): string {
  return [indicator.description, ECONOMIC_CONTEXT[indicator.id]].filter(Boolean).join(" ");
}
