import type { EconomicIndicator } from "@/types";

/** Editorial review date; market observations keep DATA_UPDATED_AT and their own dates. */
export const COMMENTARY_REVIEWED_AT = "Dec 26, 2026";

/** Interpretation of the sourced observations shown beside each economic chart. */
export const ECONOMIC_CONTEXT: Record<string, string> = {
  "opec-basket": "CountryEconomy reported the OPEC basket at $79.75 a barrel on December 29, down $0.02 from December 28. The December chart point reflects the latest verified daily assessment.",
  "us-gdp": "The December 23 third estimate confirmed annualized growth of 4.3% in Q3. Investment, consumer spending and government spending all contributed to the increase.",
  "ea-gdp": "Eurostat’s December 7 estimate put Q3 growth at 0.4% quarter over quarter and revised Q2 growth to 0.7%.",
  "china-gdp": "Q3 annual growth strengthened modestly. The November manufacturing survey stayed below 50 and covers a more recent period than the GDP report.",
  "india-gdp": "The November release attributed much of July–September growth to the secondary and services sectors. The 7.9% headline compares output with the same quarter a year earlier.",
  "us-jobless-claims": "Initial claims held at 181,000 in the week ending December 19. Continuing claims fell by 19,000 to 1.652 million in the week ending December 12.",
  "us-unemployment": "The household survey put labour-force participation at 61.8% in November and the employment-to-population ratio at 59.3%.",
  "china-mfg-pmi": "The production index improved to 50.5 in November, while new orders stayed below 50 at 49.4.",
  "india-mfg-pmi": "The December flash survey reported faster factory output growth and stronger domestic new orders.",
  "taiwan-mfg-pmi": "Firms reported stronger domestic and export orders in November. This reading comes from the S&P Global survey. Taiwan’s CIER publishes a separate PMI.",
  "south-korea-mfg-pmi": "Manufacturers reported faster production growth, supported by orders for semiconductors, related electronics and automobiles.",
  "india-services-pmi": "The December flash survey indicated faster expansion in services activity.",
  "us-cpi": "BLS reported 3.7% annual inflation before seasonal adjustment and a 0.1% seasonally adjusted monthly decline in November, led by lower gasoline prices. The chart calculates annual inflation from the seasonally adjusted index. October’s annual comparison is missing because BLS could not collect October 2025 prices during the shutdown.",
  "ea-hicp": "Eurostat’s final November release confirmed 3.7% annual harmonised inflation, down from 4.0% in October.",
  "us-ppi": "Producer prices fell 0.1% from October on a seasonally adjusted basis as energy prices fell 6.8%. The BLS reported a 5.7% unadjusted annual increase. The chart calculates 5.74% annual growth from the seasonally adjusted index.",
  "brent-oil": "Brent gave back $3.10 a barrel between Tuesday and Thursday. It finished Christmas Eve $9.87 above WTI.",
  "natural-gas": "After a rebound on Tuesday, January futures fell for two sessions. Thursday’s $3.444 close was 12.7 cents below the previous Friday.",
  "us-payrolls": "The December 4 release revised September and October payroll gains down by a combined 78,000.",
  "ca-unemployment": "Statistics Canada reported that about 57,000 fewer people were looking for work in November.",
  "ca-payrolls": "Full-time employment rose by about 47,000 while part-time employment fell by about 23,000. The employment rate held at 60.5%.",
  "us-fed-funds": "The card shows November’s 3.88% monthly average, while Markets shows the daily effective rate. The Fed announced a 25-basis-point increase in its target range to 4.00–4.25% on December 9, effective December 10.",
  "ca-policy-rate": "The Bank of Canada cited a resilient economy and persistent cost pressures in its December 9 decision. It set the Bank Rate at 3.00% and the deposit rate at 2.70% alongside its 2.75% overnight target.",
  "us-trade-balance": "The October goods-and-services deficit widened as the goods deficit increased and the services surplus shrank.",
  "ca-trade-balance": "October’s merchandise surplus narrowed to C$4.5 billion from C$5.7 billion in September as exports fell more than imports. The Canadian series covers goods, while the US series includes goods and services.",
  "us-tax-receipts": "Federal current tax receipts rose by $34.03 billion at an annual rate in Q3. The annual rate measures the pace of receipts over the quarter.",
  "ca-tax-receipts": "The increase strengthens the reported federal revenue side. The series is total government revenue at an annualised pace, so it is broader than taxes alone and cannot establish an improvement in the budget balance.",
  "ca-gdp": "Statistics Canada reported 0.5% real growth in Q3, rounded from 0.54% in the source series. Domestic demand supported the expansion. This is ordinary quarter-over-quarter growth.",
  "ca-gdp-monthly": "Output grew 0.20% in October after a revised 0.27% decline in September. Mining, quarrying and oil and gas extraction rose 3.2%, more than reversing September’s decline in that sector.",
  "ca-cpi": "Headline inflation eased in November. Gasoline prices rose 11.1% from a year earlier, after increasing 30.9% in October. Inflation excluding gasoline slowed to 2.0% from 2.2%.",
  "us-retail-sales": "The December 16 advance release showed sales flat month over month and 6.2% higher year over year in nominal terms. The chart uses the calculated annual rate from the seasonally adjusted series.",
  "ca-retail-sales": "Retailers sold 1.0% less in dollar terms than in September, with motor vehicle and parts dealers accounting for the largest decline. Sales volume fell 1.3%.",
  "us-mfg-pmi": "The December flash survey reported the first decline in factory output since May 2025. The preliminary headline index stayed above 50.",
  "us-services-pmi": "The December flash services index indicated the slowest expansion since June. The December reading is preliminary.",
  "ca-mfg-pmi": "The headline moved just above 50 in November, while respondents reported a second consecutive monthly drop in output.",
  "ca-services-pmi": "The November survey marked a sixth consecutive monthly decline in services activity. New business also contracted.",
};

export function economicCommentary(indicator: Pick<EconomicIndicator, "id" | "description">): string {
  return [indicator.description, ECONOMIC_CONTEXT[indicator.id]].filter(Boolean).join(" ");
}
