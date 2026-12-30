# OPEC Reference Basket

The Global Economy Energy section uses each month's last available daily assessment. The Markets table calculates period returns and its 52-week range from daily observations. All values are in US dollars per barrel.

The December 7, 2026 import used a site-owner-supplied OPEC XML extract covering September 18 through December 4. It added 31 daily observations, revised 16 overlapping October values, and retained the earlier history. The October 22 assessment was revised from $115.09 to $114.84. The final assessments for October and November were $115.64 and $85.08, respectively.

The December 10 and 11 reviews added four daily assessments from [CountryEconomy](https://countryeconomy.com/raw-materials/opec) while the official feed was unavailable. The [OilMonster public table](https://www.oilmonster.com/crude-oil-prices/opec-basket-price/102/3) also shows the December 8–10 rows. On December 14, both public tables confirmed the December 11 assessment.

| Assessment date | USD per barrel | Verification |
| --- | ---: | --- |
| December 7, 2026 | $83.80 | CountryEconomy |
| December 8, 2026 | $82.20 | CountryEconomy and OilMonster |
| December 9, 2026 | $82.77 | CountryEconomy and OilMonster |
| December 10, 2026 | $81.15 | CountryEconomy and OilMonster |
| December 11, 2026 | $76.90 | CountryEconomy and OilMonster |
| December 14, 2026 | $76.71 | CountryEconomy and OilMonster |
| December 15, 2026 | $75.90 | CountryEconomy and OilMonster |
| December 16, 2026 | $76.30 | CountryEconomy and OilMonster |
| December 17, 2026 | $80.05 | CountryEconomy and OilMonster |
| December 18, 2026 | $80.19 | CountryEconomy and OilMonster |
| December 21, 2026 | $80.12 | CountryEconomy and OilMonster |
| December 22, 2026 | $81.89 | CountryEconomy and OilMonster |
| December 23, 2026 | $81.38 | CountryEconomy |
| December 24, 2026 | $79.19 | CountryEconomy |
| December 28, 2026 | $79.77 | CountryEconomy and OilMonster |
| December 29, 2026 | $79.75 | CountryEconomy |

CountryEconomy matches the owner-supplied export on December 2 ($87.20), December 3 ($85.79) and December 4 ($82.94). OilMonster also matches December 3 and 4 in its public table. Both public tables show $84.13 on December 1. The archive retains the $84.15 observation from the owner-supplied OPEC export pending direct verification from OPEC.

The December 17 review found a revised December 10 value of $81.00 in CountryEconomy and $81.15 in OilMonster. The saved December 10 assessment remains $81.15 pending the official OPEC assessment. The December 18 review confirmed the discrepancy and found matching December 15–17 prices in both public tables.

Run `npm run fetch:opec` to refresh from the [official OPEC feed](https://www.opec.org/opec-basket-price.html), or use `npm run fetch:opec -- --file /path/to/export.xml` to import a full XML archive. For a partial extract, validate the observations and reconcile overlapping dates with the saved daily history before passing the merged archive to the importer.
