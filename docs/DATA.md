# Finance with Kunal — Data & Architecture reference

Deep reference for data sources and component internals. The quick overview is in
[`../CLAUDE.md`](../CLAUDE.md) — read this file only when touching data or a specific component.

## Refresh schedule

The scheduled refresh runs at noon in Vancouver, Monday through Saturday.
Weekdays cover Markets, Vantage AI and the associated copy, ticker and Market
Brief. Saturday adds all Economy releases, research, headlines, sources and
the weekly commentary. Skip Sundays. Use the most recent completed session
by the cutoff for each market and only completed UTC days for crypto. Keep
each release date and weekly coverage period distinct. Historical articles
retain their original dates.

## January 1, 2027 noon refresh

The [NSE closing file](https://archives.nseindia.com/content/indices/ind_close_all_01012027.csv)
shows the Nifty 50 at 25,275.50, down 0.14% for the day and year.
The [S&P 500](https://apnews.com/article/5100e06c7dfd3bae4fc2b18021c0b273)
finished December 31 at 7,265.61, up 6.14% for 2026. Tokyo, Seoul, Jakarta
and Frankfurt retain December 30 index closes. Other equity indices and all
16 ETFs end December 31. Each YTD chart follows its quote year and uses
the prior year's final session while that close is on the daily grid.
The weekly brief still covers the week ending December 25.

Seven heatmaps compare December 24 and 31. India compares December 24
with January 1 because December 25 was a holiday. Sources include
[HKEX](https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261231e.htm),
[NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20270101_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261231&type=ALLBUT0999&response=json).
Tokyo, Seoul and Frankfurt retain December 30 returns. Only 417310.KS
and 2867.TW are missing. The 25.77% fall in HR.UN measures price change
and excludes the [special distribution](https://www.hr-reit.com/wp-content/uploads/2026/12/Final-NCIB-Dec-2026-Regular-and-Special-Distribution-News-Release.pdf).

The AI daily grid spans December 24–January 1. Three Japanese and Korean
stocks use December 30 closing FX, while 25 listings end December 31.
India's January 1 comparison uses the last completed FX session. All four
[crypto series](https://coinmarketcap.com/historical/20261231/) end December 31 UTC.
[March Brent](https://finance.yahoo.com/quote/BZH27.NYM/history/) rose
from $84.32 to $90.33. The rolling week includes the change from February
to March Brent and from January to February natural gas. Silver, copper
and aluminum retain their March contracts.

The Indian 10-year yield ends January 1. Eight yields including the US and
Canada end December 31. Germany, Indonesia and Korea retain December 30
because the December 31 rows showed no trading range. Japan’s [official file](https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/jgbcme.csv)
ends December 25. The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 30. The [OPEC basket](opec-basket.md) remains
at $79.75 on December 29. The official feed returned HTTP 403 and the public
tables provided no later assessment.

## December 30, 2026 noon refresh

Ten equity indices and five non-US AI stocks use Wednesday closes.
The US and Canadian indices, 16 ETFs, nine futures, FX and 23 US-listed
AI stocks end December 29. The [TSX historical table](https://www.investing.com/indices/s-p-tsx-composite-historical-data)
reports 35,533.16. Silver, copper and aluminum use March 2027 contracts
and January natural gas ends at $3.08. The four [crypto series](https://coinmarketcap.com/historical/20261229/)
end December 29 UTC. The December 23–30 AI comparisons use Tuesday’s
completed FX rates for Wednesday’s foreign closes. The weekly brief ends
December 25. The headlines include [Nikkei’s closing summary](https://indexes.nikkei.co.jp/en/nkave/archives/summary?dt=20261230&idx=nk225)
and [Google’s December 29 disclosure](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/).

North American heatmaps compare December 22 and 29. Brookfield Renewable
uses BEP.UN at C$52.23 and BEP at C$53.50 across its one-for-one conversion.
The other eight compare December 23 and 30 using closing quotes and
[HKEX](https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261230e.htm),
[NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261230_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261230&type=ALLBUT0999&response=json).
For six Korean stocks where Naver differed, the [Korea Economic Daily](https://markets.hankyung.com/indices/kospi)
closing tables agreed with the 15:30 Seoul quotes. Naver supplied the unchanged
prices for 020560 and 348950. Only 417310.KS and 2867.TW lack returns.

Ten yields end December 30. The UK, German, South Korean and Chinese
tables revised their December 29 observations. The US and Canadian yields
end December 29, with Canada cross-checked against the [Bank of Canada](https://www.bankofcanada.ca/valet/observations/BD.CDN.10YR.DQ.YLD/json?recent=10).
[Japan’s Ministry of Finance](https://www.mof.go.jp/english/policy/jgbs/reference/interest_rate/jgbcme.csv)
ends December 25. The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 29. CountryEconomy reported the [OPEC basket](opec-basket.md)
at $79.75 for that date. OilMonster ended December 28 and the official feed
returned HTTP 403. The December 10 discrepancy remains unresolved.

## December 29, 2026 noon refresh

Ten equity indices and five non-US AI listings use December 29 closes.
The US indices, four US ETFs, 23 US-listed AI stocks, futures, FX and
[crypto](https://coinmarketcap.com/historical/20261228/) end December 28.
January natural gas fell from $3.444 to $2.987 on the same contract.
[Toronto](https://www.tsx.com/en/news?id=1201&month=12&year=2026)
was closed Monday, so the TSX and Canadian ETFs retain December 24 prices.
The AI comparison spans December 22–29. Both final dates use Monday’s
completed FX quotes. The weekly brief still covers the week ended December 25.

Eight heatmaps compare December 22 and 29, including data from
[HKEX](https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261229e.htm),
[NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261229_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261229&type=ALLBUT0999&response=json).
US heatmaps compare December 21 and 28. Toronto retains its December 24
snapshot. Of 1,611 constituents, 1,609 have returns. Both 417310.KS and
2867.TW remain unavailable.

Ten sovereign yields end December 29. The historical tables for Germany,
South Korea and China revised December 28 closes. Canada and Japan retain
December 24 and 25 respectively. The US 10-year yield closed at 5.036%
on December 28. The December 29 published 52-week range has both extremes
outside Tuesday’s session range. The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 28. Two public tables confirmed that day’s
[OPEC basket](opec-basket.md) at $79.77. The December 10 discrepancy remains open.

## December 28, 2026 noon refresh

Nine equity indices, seven heatmaps and five non-US AI stocks use Monday
closes. [Toronto](https://www.tsx.com/en/news?id=1201&month=12&year=2026)
and [London](https://www.londonstockexchange.com/en/resources/markets-products/business-days)
observed Boxing Day. US markets were still open. Their previous closes,
all 16 ETFs and the nine futures remain dated December 24. The comparison
chart spans December 21–28. It carries closed markets forward and uses
Friday’s completed FX quotes for Monday’s foreign listings. The four
[crypto series](https://coinmarketcap.com/historical/20261227/) end
December 27 UTC. The weekly read still covers the week ending December 25.

The seven new heatmaps compare December 21 and 28 closes. Sources include
[HKEX](https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261228e.htm),
[NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261228_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261228&type=ALLBUT0999&response=json).
Tokyo and Seoul use closing quotes in place of incomplete hourly bars.
Naver supplied the dated unchanged prices for 020560 and 348950.
The archive covers 1,609 of 1,611 constituents. The two remaining gaps
are 417310.KS and 2867.TW.

Nine sovereign yields end December 28 and Japan’s ends December 25.
The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 24. [CountryEconomy](https://countryeconomy.com/raw-materials/opec)
reported the [OPEC basket](opec-basket.md) at $81.38 on December 23 and
$79.19 on December 24. OilMonster ended December 22 and the official
feed returned HTTP 403. The December 10 discrepancy remains unresolved.
[SK hynix](https://news.skhynix.com/en/mass-production-hbm4e/) announced
mass production of its eight-layer 32 GB HBM4E stack on December 27.

## December 26, 2026 weekend review

The December 25 weekly read compares the last trading session of the week
with December 18. The Market Brief and heatmaps keep rolling seven-day
comparisons by instrument. This matters for the S&P 500. Its last close
was December 24, up 1.78% from December 18 and 3.26% from December 17.
[Tokyo and Shanghai](https://apnews.com/article/479c58d8cc02b7e8fdba1d3caa8e09d1)
traded Friday. The Nikkei heatmap has 223 December 18–25 returns.
The other ten maps keep their verified holiday dates. The
[December 17](https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261217e.htm)
and [December 24](https://www.hkex.com.hk/eng/stat/smstat/dayquot/d261224e.htm)
exchange sheets confirmed all 95 Hong Kong returns. Two tiles remain
unquoted, 417310.KS and 2867.TW.

[Crypto](https://coinmarketcap.com/historical/20261225/) ends December 25
UTC. The FX series use completed Friday quotes, including the last hourly
observations for missing daily bars. DXY and iron ore end December 24.
The AI chart covers December 18–25, carrying the last converted close
forward on exchange holidays. The stock table keeps returns relative to
each stock’s own trading date. The [OPEC basket](opec-basket.md) ends
December 22 at $81.89. Both secondary tables end there and the official
feed returned HTTP 403. The effective federal funds rate remains dated
December 23. The [Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612)
and [Bank of Canada](https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/)
curves end December 24. The Treasury par yield and the Markets benchmark
are separate series.

The [US third estimate](https://www.bea.gov/index.php/news/2026/gdp-third-estimate-industries-corporate-profits-state-gdp-and-state-personal-income-3rd)
confirmed 4.3% annualized Q3 growth. Initial claims were unchanged at
181,000 for December 19. [Canadian GDP](https://www150.statcan.gc.ca/n1/daily-quotidien/261223/dq261223a-eng.htm)
grew 0.20% in October after a revised 0.27% decline.
[UK quarterly national accounts](https://www.ons.gov.uk/economy/grossdomesticproductgdp/timeseries/ihyq/qna)
supersede the preliminary PN2 release. [Korean GDP](https://fred.stlouisfed.org/series/NAEXKP01KRQ657S)
grew 1.06% quarter over quarter. November unemployment reached 2.5% in
[Japan](https://www.stat.go.jp/data/roudou/sokuhou/tsuki/index.html) and
2.8% in [Mexico](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/iooe/IOE2026_12.pdf).
Mexico has only four sourced readings and remains outside the three-year
display window. All nine PMIs retain their verified periods. The four US
and India readings are December flash estimates.

[Crunchbase](https://news.crunchbase.com/ai/venture-funding-startups-2026-charts-data/)
reports a 56–92% monthly AI share of global venture funding through November.
The Census adoption survey retains its December 17 release and Challenger
job cuts retain their November period.

## December 24, 2026 noon refresh

The [US](https://www.nyse.com/trade/hours-calendars) and
[Toronto](https://www.tsx.com/en/news/?id=1201&year=2026) exchanges closed
at 1 p.m. Eastern on Christmas Eve. Eleven indices, all 16 ETFs and 28 AI
stocks use Thursday closes. Frankfurt and Jakarta retained Wednesday’s
closes. The 12 AI comparisons use the same trading calendar as the stocks.
Currency quotes and USD conversions use December 23 as the last completed
FX day. [Crypto](https://coinmarketcap.com/historical/20261223/) ends at
the December 23 UTC close. The weekly brief still covers December 18.

Ten heatmaps compare December 17 and 24. The DAX retains December 16–23.
The [NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261224_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261224&type=ALLBUT0999&response=json)
provided official closes. [Brookfield Renewable](https://www.sec.gov/Archives/edgar/data/1533232/000110465926140590/tm2632436d1_ex99-17.htm)
converted one for one. The TSX return compares BEP.UN at C$50.06 with
BEP at C$48.76. Use the former symbol for pre-December 24 anchors when
the successor history is incomplete. Of 1,611 tiles, 1,609 have verified
returns. The exceptions remain 417310.KS and 2867.TW.

The [CME holiday schedule](https://www.cmegroup.com/tools-information/holiday-calendar/files/2026/christmas-holiday-settlement-times-2026.pdf)
allowed eight futures closes by noon. February Brent and January natural
gas and soybeans use BZG27, NGF27 and ZSF27 to avoid mixing contracts
across December 23 and 24. Iron ore remains at December 23 and the
[OPEC basket](opec-basket.md) at December 22. US, Indonesian and Japanese
10-year yields end December 23. The other ten end December 24.
The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported a 4.14% effective rate for December 23.

## December 23, 2026 noon refresh

Ten Asian and European indices and five AI listings reflect Wednesday
closes. North American equities, ETFs, futures, FX and the four
[crypto assets](https://coinmarketcap.com/historical/20261222/) end December 22.
The USD comparison charts use Tuesday’s completed FX data. The December 22
North American closes missing from the daily feed were checked against
Tuesday’s saved closing quotes and Wednesday’s previous-close fields. The
heatmaps use unadjusted closes for DHR, MDT and STX. WTI rolled from
January to February. Its 2.93% change includes the contract roll.

The three North American heatmaps compare December 15 and 22. Eight others
use December 16 and 23, including the [NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261223_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261223&type=ALLBUT0999&response=json)
closing archives. Tingyi uses the December 15 close because December 16
had no closing price. Of 1,611 tiles, 1,609 have verified returns. The
exceptions remain 417310.KS and 2867.TW.

The [ECB deposit facility rate](https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html)
rose to 2.75% effective December 23. The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 22. Both [OPEC basket tables](opec-basket.md)
reported $81.89 per barrel. US, Canadian and Japanese yields end December 22.
The other ten yields end December 23. South Africa uses December 15 as its
weekly anchor because December 16 was a holiday.

[Crunchbase’s December 23 report](https://news.crunchbase.com/ai/venture-funding-startups-2026-charts-data/)
covers private funding for frontier AI labs through December 7. Its 70%
concentration figure uses a different period and denominator from the
first-half comparison. The weekly commentary still ends December 18.

## December 22, 2026 noon refresh

The noon Vancouver cutoff includes Tuesday closes for ten Asian and European
indices and five AI listings. North American indices, 16 ETFs, US-listed AI
stocks, nine futures, FX and the [four crypto series](https://coinmarketcap.com/historical/20261221/)
end December 21. The [TSX close](https://www.investing.com/indices/s-p-tsx-composite-historical-data)
was 34,956.56. Monday’s final FX quotes now apply to the Monday and Tuesday
AI comparisons. The weekly commentary still covers the week ended December 18.
[Yonhap](https://en.yna.co.kr/view/AEN20261222006000320?section=economy-finance%2Feconomy)
reports Tuesday’s KOSPI close.

The three North American heatmaps compare December 14 and 21. The other
eight compare December 15 and 22. The [NSE](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261222_F_0000.csv.zip)
and [TWSE](https://www.twse.com.tw/rwd/en/afterTrading/MI_INDEX?date=20261222&type=ALLBUT0999&response=json)
archives provide daily closes for both dates. The heatmaps retain 1,609 of
1,611 returns. No December 22 close was verified for 417310.KS or 2867.TW.

The US, Canadian and Japanese ten-year yields cover December 21. The other
ten cover December 22. The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported a 4.14% effective rate for December 21. The ECB change takes effect
December 23. The [OPEC basket](opec-basket.md) was $80.12 on December 21.
The expiring [January WTI](https://finance.yahoo.com/quote/CLF27.NYM/history/)
settled at $81.94. Silver, copper and aluminum retain the March 2027 contracts
used on Friday.

## December 21, 2026 noon refresh

Ten Asian and European benchmarks, five Vantage AI listings and nine USD
benchmark comparisons reflect Monday closes. The comparison charts carry
forward the last completed close for markets still trading. FX conversions
use Friday’s closing rates. US and Canadian equities, ETFs, futures and FX
retain December 18 quotes. The Market Brief still covers the week ended
December 18. The four crypto series include the completed
[December 19](https://coinmarketcap.com/historical/20261219/) and
[December 20](https://coinmarketcap.com/historical/20261220/) UTC sessions.

Eight heatmaps compare December 21 with December 14. Exchange-stamped closing
quotes replace incomplete hourly prices. The Nifty uses NSE archives for
[December 14](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261214_F_0000.csv.zip)
and [December 21](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261221_F_0000.csv.zip).
Naver Finance shows unchanged prices and zero volume for
[020560](https://m.stock.naver.com/api/stock/020560/price?pageSize=10&page=1)
and [348950](https://m.stock.naver.com/api/stock/348950/price?pageSize=10&page=1).
Across 11 indices, 1,609 of 1,611 tiles have returns. 417310.KS and 2867.TW
lack verified Monday quotes and are excluded from sector returns.

Ten sovereign yields reflect Monday closes. Japan’s Ministry of Finance
published the December 18 yield. The [Bank of Japan](https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k261218a.pdf)
overnight target rose to 1.50% effective December 21. The
[New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 18. Both [OPEC basket tables](opec-basket.md)
show $80.19 per barrel for December 18.

## December 19, 2026 weekend review

Friday’s final futures data replace the preliminary metal quotes below.
February gold closed at $3,677.90 per ounce, March silver at $43.139 per
ounce, March copper at $5.45 per pound and March aluminum at $2,814 per
tonne. The December 18 iron ore close was $89.51 per tonne. The continuous
histories retain earlier contract rolls and the verified December 17 closes.
[Gold](https://finance.yahoo.com/quote/GCG27.CMX/history/)
· [Silver](https://finance.yahoo.com/quote/SIH27.CMX/history/)
· [Copper](https://finance.yahoo.com/quote/HGH27.CMX/history/)
· [Aluminum](https://finance.yahoo.com/quote/ALIH27.CMX/history/)
· [Iron ore](https://trading-commodity.com/download/tio/)

The [US Dollar Index](https://finance.yahoo.com/quote/DX-Y.NYB/history/)
closed at 106.29. The final Friday euro and sterling quotes, stamped Saturday
by the provider, flow through to Schneider Electric and the three affected
benchmark comparisons in Vantage AI. For CAD and JPY the dated closing quotes
remain in place. All 11 heatmaps agree with the December 18 archive. The weekly
brief retains its Friday end date. The Canadian CPI and euro area GDP links
now cover the figures shown.

## December 18, 2026 closing snapshot

The [US market close](https://apnews.com/article/d4b680a5fa081093dd08a4b022ae55ac)
and the full set of 13 equity benchmarks, 16 ETFs, six FX series and 28 Vantage
AI stocks cover December 18. Seven delayed Asian index rows use exchange-dated
closing quotes. The heatmap retains 1,610 of 1,611 rolling one-week returns.
All 50 Nifty returns use NSE closing prices from [December 11](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261211_F_0000.csv.zip)
and [December 18](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261218_F_0000.csv.zip).
The weekly commentary and five homepage headlines cover the week ended December 18.

The four crypto series now use the completed [December 18 UTC closes](https://coinmarketcap.com/historical/20261218/)
from CoinMarketCap. Bitcoin closed at $45,702.83, Ethereum at $1,514.79,
Solana at $57.6936 and BNB at $442.88. The December 11–17 observations
reconcile with the published history within rounding. The evening Yahoo feed
had delayed daily bars for several markets. The verified December 18 equity
closes, currency conversions, AI quotes and rolling one-week heatmaps are
unchanged.

[Brent](https://apnews.com/article/a75a8821396d828af35003cb0aafb3b7) settled at
$90.02 and [WTI](https://stockmarketwatch.com/live/stock-market-today) at $81.25.
[January soybeans](https://mnbl.websol.barchart.com/?module=futureDetail&override=&popup=1&region=US&symbol=ZSF27)
settled at 1,271.25 cents per bushel. February gold, March silver, copper and
aluminum, and January natural gas use exchange-dated last trades from Yahoo
Finance, subject to reconciliation when final settlements are available.
Iron ore retains its December 17 price of $89.62. The [OPEC basket](opec-basket.md)
rose to $80.05 on December 17.

Twelve 10-year yields are dated December 18. Japan retains the December 17
Ministry of Finance observation. Investing.com revised the December 11 and 17
China and Korea comparisons. The [US Treasury curve](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612)
is 4.98% for 10 years and 5.37% for 30 years. Canada’s paired curve ends
December 16. The [New York Fed](https://markets.newyorkfed.org/api/rates/unsecured/effr/last/5.json)
reported 4.14% for December 17.

[Canadian retail sales](https://www150.statcan.gc.ca/n1/daily-quotidien/261218/dq261218a-eng.htm)
fell 1.0% in October from September. Nominal annual growth was 6.1% after a
revised 7.2%. [Malaysia’s November CPI](https://www.dosm.gov.my/portal-main/release-content/consumer-price-index-nov2026)
rose 1.9% year over year. Vantage AI adds the [reported Physical Intelligence
financing](https://news.crunchbase.com/venture/biggest-funding-rounds-databricks-ramp-physical-intelligence/)
of $1.5 billion at a $20.6 billion valuation.

## December 17, 2026 closing snapshot

All 13 equity indices and sovereign yields, 16 ETFs, nine commodity futures, six
currency series and 28 AI stocks have December 17 observations. Eleven delayed
AI stock daily rows use exchange-dated regular-session prices. The four crypto
daily rows use completed December 17 UTC closes, with the two preceding
CoinMarketCap observations matching the Yahoo history. The heatmaps carry
1,610 of 1,611 rolling one-week returns. All 50 Nifty constituents reconcile to
official NSE December 10 and 17 closing prices.
[CoinMarketCap](https://coinmarketcap.com/historical/20261217/)
· [NSE December 17 bhavcopy](https://archives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261217_F_0000.csv.zip)

December 17 settlements include Brent at $89.66, WTI at $81.51, iron ore at
$89.62 and January soybeans at 1,259.50 cents per bushel. The generic aluminum
futures series rolls from February to March between December 15 and 16. Its
March daily comparison uses $2,719.50 and $2,778.00 per tonne. Longer returns
on the continuous series can include the effect of rolling contracts.
[Oil settlements](https://pflpetroleum.com/reports/petroleum-daily-report-12-17-2026/)
· [CME aluminum settlements](https://www.cmegroup.com/markets/metals/base/aluminum/settlements)
· [CME soybean settlements](https://www.cmegroup.com/markets/agriculture/oilseeds/soybean/settlements)

The U.S. Treasury's December 17 official curve uses 4.99% for 10 years and
5.38% for 30 years. Canada's official curve ends December 16 at 3.58% and
4.02%. All 13 benchmark yield ranges have December 17 observations. The
New York Fed's latest effective federal funds rate is 4.14% on December 16.
The Bank of England held 4.00% on December 17. Bank Indonesia raised its
BI-Rate to 6.25% on December 16. Taiwan's discount rate of 2.125% took effect
December 18 local time, before this refresh cutoff. The ECB announced a 2.75%
deposit rate effective December 23. The Bank of Japan announced a 1.50% target
effective December 21, following its December 18 local decision.
[U.S. Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612)
· [Bank Indonesia](https://www.bi.go.id/en/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx)
· [Taiwan CBC](https://www.cbc.gov.tw/en/cp-448-197377-c4caa-2.html)

The OPEC basket assessment was $75.90 on December 15 and $76.30 per barrel on
December 16. U.S. jobless claims fell to 181,000 for the week ending December
12, and the preceding week was revised to 195,000. November U.S. retail sales
grew 6.25% year over year on the adjusted nominal series, after a revised 6.89%.
Eurostat confirmed November euro area HICP at 3.7%. November CPI was 3.6% in
the UK and 2.5% in Japan. Australia's unemployment rate fell to 4.8%.
[US Department of Labor](https://www.dol.gov/ui/data.pdf)
· [Eurostat](https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-17122026-ap)
· [OPEC basket provenance](opec-basket.md)

The December 16 flash PMIs were 52.2 for U.S. manufacturing, 51.7 for U.S.
services, 56.5 for India manufacturing and 57.6 for India services. Each
December point is labelled flash and preliminary. November final observations
remain in the history.
[S&P Global U.S. commentary](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/12/us-flash-pmi-signals-abrupt-economic-slowdown-as-manufacturing-output-contracts)
· [India flash PMI report](https://www.business-standard.com/amp/economy/news/india-s-flash-composite-pmi-rises-to-58-2-in-december-as-orders-pick-up-126121600274_1.html?isa=yes)

Vantage AI includes the December 17 Census BTOS release, with current AI use
at 24.7% and expected use at 29.0%. Micron's Q1 FY27 results, Jabil's FY27
guidance and Databricks revenue disclosure update the research indicators.
The Databricks, Ramp, Cyera and Terray rounds enter the funding table. The
weekly commentary covers the week ended December 4.

## December 15, 2026 closing snapshot

All 13 equity indices and sovereign yields, 16 ETFs, six currency series and 28
AI stocks use December 15 observations. Published index closes and dated
regular-session prices fill delayed Yahoo daily rows. The heatmaps carry
1,610 of 1,611 rolling one-week returns. Southern Cross Gold resumed trading
on December 15 and closed at C$8.00. The weekly commentary covers the week
ended December 4. [CIRO resumption notice](https://iiroc.mediaroom.com/2026-12-15-Canadian-Investment-Regulatory-Organization-Trade-Resumption-SXGC)

Eight commodity futures use December 15 settlements, including Brent at $83.17
and WTI at $76.08. The latest verified iron ore settlement is $89.71 on
December 14. The four crypto prices use completed December 15 UTC closes.
[Oil settlements](https://www.dtnpf.com/agriculture/web/AG/news/world-policy/article/2026/12/15/oil-futures-settle-4-month-low-glut)
· [CoinMarketCap](https://coinmarketcap.com/historical/20261215/)

The U.S. Treasury's December 15 10-year and 30-year yields were 4.84% and
5.24%. Canada's official curve ends December 14 at 3.55% and 3.99%. The
latest verified OPEC basket assessment is $76.71 per barrel on December 14.
[U.S. Treasury](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612)
· [Bank of Canada](https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/)
· [OPEC basket provenance](opec-basket.md)

U.S. producer price inflation was 5.74% year over year using the seasonally
adjusted index, down from a revised 6.31% in October. The BLS unadjusted
annual headline was 5.7%. UK unemployment was 4.7% for August through October.
South Korea's seasonally adjusted unemployment rate was 2.6% in November.
The latest final readings for tracked PMI series cover November.
[BLS](https://www.bls.gov/news.release/archives/ppi_12152026.htm)
· [ONS](https://www.ons.gov.uk/releases/uklabourmarketdecember2026)
· [Korean Ministry of Data and Statistics](https://www.korea.kr/briefing/pressReleaseView.do?newsId=156793939)

Vantage AI adds the Halter, Irregular and ClickHouse funding rounds. OpenAI's
November enterprise data put the agentic share of measured output tokens at 76%.
[OpenAI Enterprise Signals](https://openai.com/signals/enterprise-data/)

## December 14, 2026 closing snapshot

All 13 equity indices, 16 ETFs, six currency series and 28 AI stocks have
December 14 observations. Delayed Yahoo daily rows were filled from published
index and ETF closes or the final regular-session bar where a final daily row
was unavailable. The heatmaps carry 1,609 of 1,611 rolling one-week returns
dated December 14. The weekly commentary covers the week ended December 4.

Eight commodity futures use verified December 14 closing settlements, including
Brent at $84.78 and WTI at $77.52. Iron ore retains its December 11 settlement of
$90.39. The four crypto daily rows use the completed [CoinMarketCap UTC closes](https://coinmarketcap.com/historical/20261214/)
while Yahoo's daily rows lagged. The two preceding CoinMarketCap closes match the
saved Yahoo values for all four assets within the display rounding.

All 13 sovereign yields are dated December 14. The U.S. curve uses the Treasury's
published 4.86% 10-year yield and 5.24% 30-year yield, while the Canadian official
curve ends December 11. South Africa's current published 52-week range could
not be verified. OPEC's latest verified assessment is $76.90 on December 11.

South Korea's seasonally adjusted October unemployment rate was 2.5%, down
from 2.6% in September. The October reading comes from the [OECD release](https://www.oecd.org/content/dam/oecd/en/data/insights/statistical-releases/2026/12/unemployment-rates-oecd-12-2026.pdf#page=4).

Vantage AI adds Oracle's $10.04B quarterly cloud infrastructure revenue, which
includes non-AI workloads. NetBox Labs reported a Series C of more than $85M.

## December 14, 2026 official releases

India's November all-items CPI was a provisional 6.17% year over year, up from
6.09% in October. Canada's November all-items CPI was 2.36% year over year, down
from 3.09% in October using the unadjusted index. The published Canadian headline
rounds these values to 2.4% and 3.1%. [India MoSPI](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2349348&lang=2&reg=48)
· [Statistics Canada](https://www150.statcan.gc.ca/n1/daily-quotidien/261214/dq261214a-eng.htm)

The dated US and Canadian official yield curves now include December 11. The
New York Fed's December 11 effective federal funds rate is 4.14%. The December 11
OPEC basket assessment is $76.90 per barrel, confirmed on December 14 through the
two public tables documented in [the basket's provenance notes](opec-basket.md).

## December 13, 2026 weekend market refresh

All four crypto series extend through the December 13 UTC close. The equity
heatmaps use final December 11 daily closes where Yahoo Finance had previously
supplied provisional bars. Coverage remains 1,609 dated returns out of 1,611.
The December 11 archive entry uses the revised rolling one-week returns.

Japan's Ministry of Finance published the December 11 10-year yield of 2.586%
on December 14 in Japan, before the Sunday Vancouver cutoff. The US and
Canadian paired yield curves end December 10. OPEC's latest verified assessment
is $81.15 per barrel on December 10. The weekly commentary covers the week
ended December 4.

## December 12, 2026 weekend refresh

Yahoo Finance's December 11 daily closes update the remaining overseas equity
indices, iron ore and Schneider Electric. The daily records also supersede the
provisional final session bars for U.S. ETFs and AI stocks and the last-trade
prices for oil futures. Crypto includes completed December 12 UTC closes.
The December 11 heatmap has 1,609 of 1,611 dated returns. Southern Cross Gold
Consolidated was [halted before the Toronto session](https://www.newswire.ca/fr/news-releases/canadian-investment-regulatory-organization-trading-halt-sxgc-867185191.html).
Mercuries Life was [delisted in September](https://www.twse.com.tw/rwd/en/company/suspendListing?response=html).

OPEC's latest verified assessment remains $81.15 per barrel on December 10.
The weekly commentary covers the week ended December 4.

## December 11, 2026 closing snapshot

The S&P 500, Nasdaq-100 and S&P/TSX Composite use December 11 closes. Other
equity indices, crypto, iron ore and Schneider Electric retain December 10
observations because the next daily closes were unavailable from Yahoo Finance.
For the affected U.S. ETFs and AI stocks, the refresh uses Yahoo Finance's final
regular-session bar and checks representative prices against published closes.
The six currency quotes carry their Yahoo daily dates. Brent and WTI use the
provider's closing trades. The heatmap has 1,609 of 1,611 returns dated December 11.
Japan's official 10-year yield and the official paired US and Canadian curves
end December 10. China's 52-week range remains unavailable. OPEC's latest
verified assessment is $81.15 per barrel on December 10.

Brazil's November IPCA was 4.82% year over year, Malaysia's October unemployment
rate was 3.0%, and France's final November HICP was 3.1% year over year. The
France headline uses INSEE's final release while Eurostat still carries its
flash estimate. Vantage AI adds Karman Industries' $320M Series B. The weekly
commentary covers the week ended December 4.

## December 10, 2026 closing snapshot

Equity indices, ETFs and futures use December 10 closing observations. Crypto uses
December 10 UTC closes and currencies use Yahoo Finance's dated daily quotes.
The refreshed heatmaps contain 1,610 of 1,611 dated constituent returns. Schneider
Electric's latest verified quote in the AI table is December 9. The weekly
commentary still covers the week ended December 4.

Japan's Ministry of Finance confirmed its December 10 10-year yield at 2.681%.
Taiwan's benchmark and range use December 9. China's range remains unavailable.
The US and Canadian paired official curves end December 9.

The New York Fed published the December 10 effective federal funds rate of 4.14%
on December 11. The Economy chart uses the November monthly average. The Treasury
reported a $182.6B November deficit in its monthly statement. OPEC's December 10
assessment is $81.15 per barrel, verified through the two public mirrors documented
in [the basket's provenance notes](opec-basket.md).

## December 10, 2026 pre-close refresh

The DAX, FTSE 100 and CAC 40 use verified December 10 closes. North American
equities, ETFs, futures, currency and AI quotes use December 9 closes, and the
four cryptoassets use December 9 UTC closes. The saved heatmap remains through
December 9. Five Asian benchmark yields have independently checked December 10
observations. China's latest quote uses a December 10 close and its range is
unavailable pending verification of the updated published range.

The US CPI chart shows 3.73% year over year from the seasonally adjusted
November index and leaves the October annual comparison empty. The BLS
release's unadjusted annual headline is 3.7%. Initial jobless claims were
193,000 for the week ending December 5. The HKMA raised its Base Rate to 4.50%.
Counterpoint's Q3 2026 hardware release updates the HBM revenue shares. OPEC
extends to December 9 using dated public mirrors, with the source bridge
recorded in [the basket's provenance notes](opec-basket.md).

## December 9, 2026 daily refresh

Equity indices, ETFs, currencies and all 13 sovereign yields use December 9 observations.
Heatmaps have 1,610 dated returns out of 1,611 constituents. Yahoo’s December 9 futures
rows differed from reported settlements and included thin overnight volume, so the futures
use December 8 closes. Yahoo’s completed crypto candles also end December 8. The AI stock
snapshot ends December 9 except Schneider Electric, whose latest available Yahoo close is
December 8. Both official yield curves end December 8. The weekly commentary covers the
week ended December 4.

The Bank of Canada raised its overnight target to 2.75%. The Federal Reserve announced
a 4.00%–4.25% target range effective December 10. The December 8 effective federal funds
rate was 3.89%. Canadian October merchandise trade recorded a C$4.5B surplus after
a revised C$5.7B in September. The December 9 Broadcom and NVIDIA filings source the
AI revenue updates. OPEC’s public feed returned HTTP 403, so the basket uses the December 4
assessment from the owner’s official export.

## December 8, 2026 public-source review

The weekly market snapshot uses December 4 closes. One-month returns compare with the close
on or before the same date one calendar month earlier. YTD returns start at the prior calendar
year’s final close. The US and Canadian official yield curves end December 4, and the Markets
policy-rate table shows the New York Fed’s December 7 effective rate.

The heatmaps refresh weights for nine of 11 benchmarks. The workbook records the observation
date and basis of each source, including any ETF holdings proxy. Each sector return weights only
constituents with a quote from the latest available session for that index. The December 4
snapshot has 1,610 quotes across 1,611 tiles.

The Economy update includes the October US trade deficit and the revised euro-area and Japan
GDP releases. Japan’s GDP series uses the Cabinet Office release CSV. Chile and Bangladesh CPI
and eight PMI indicators now have enough monthly observations to display charts. The monthly
PMI histories through December 2025 come from Trendonify’s public archive of S&P Global readings.
The site retains the verified 2026 final PMI readings where the archive differs.

Vantage AI includes Crunchbase’s October and November funding snapshots and newly reported
deals. The November AI share is 75% in the December 2 snapshot. The quarterly chart keeps the
original Q1–Q3 reporting vintages.

## Week ending December 4, 2026

The December 6 Vancouver refresh uses December 4 closes for all 13 equity
indices, 16 ETFs, nine commodity futures, six currency series, 28 AI stocks and
12 AI comparison indices. The four crypto series use December 4 UTC closes.
The heatmap has quotes for 1,607 of 1,618 constituents, with 1,603 dated
December 4. The weekly commentary and Market Brief use the saved returns.

Twelve sovereign yields end December 4. The Japan Ministry of Finance series
and the paired US and Canadian official yield curves end December 3. The
New York Fed reported a 3.89% effective rate for December 3. The RBI raised its
repo rate by 50 basis points to 6.00% on December 4. OPEC returned HTTP 403 and
the basket retains its verified October 22 assessment.

The November US and Canadian labour releases are reflected in the homepage and
Economy dashboard. US payrolls fell by 6,000 and Canadian employment rose by
about 24,000. India’s July–September GDP grew 7.9% YoY. The refresh also includes
November PMIs, all 17 international indicators, six emerging-economy API checks,
and official November inflation readings for Vietnam and Indonesia.

Vantage AI updates Census BTOS cycle 202624, released December 3. Its reference
period is November 2–15 and collection ran November 16–29. Current use is 24.6%
and expected use is 28.3%. Challenger counted 20,992 November job-cut
announcements citing AI out of 75,321 announced cuts.

## December 3, 2026 market snapshot

The December 3 Vancouver refresh covers 13 equity indices, 16 ETFs, nine
commodity futures, six currency series, four cryptoassets, 28 AI stocks and
12 AI comparison indices. All ETFs and currencies have December 3 observations.
The seven Asian equity indices and iron ore end December 2 in the saved Yahoo
Finance feed. Crypto uses completed December 2 UTC closes. The heatmap has
1,608 of 1,618 quotes, including 1,604 dated December 3. The remaining four
quoted tiles retain their individual observation dates. The seventh saved
heatmap snapshot powers the stock and sector hover line charts.

Twelve 10-year yields have December 3 observations. Japan’s Ministry of Finance
series and the paired US and Canadian yield curves end December 2. Published
52-week ranges and the manual yield cross-checks were reread. The New York Fed
reported a 3.89% effective rate for December 2. OPEC’s official daily feed again
returned HTTP 403, and the verified basket assessment remains dated October 22.

FRED, Bank of Canada, Statistics Canada and Eurostat were refreshed through the
existing adapters. US weekly initial claims fell to 181,000 from a revised
191,000. Canadian Q3 real GDP grew 0.5% quarter over quarter in the rounded
release. Eurostat’s November HICP flash estimate eased to 3.7% year over year.

The Markets terminal and Vantage AI quote previews use the site’s shared
paper-and-green and near-black-and-lime themes. The closing quotes stay dated in
the quote tables and previews. Markets and Vantage AI share a theme preference.

## Week ending November 27, 2026

The November 27 Vancouver snapshot refreshes all 13 equity indices, 16 ETFs,
nine commodity futures, six currency series, 28 AI stocks and 12 comparison
indices. The four crypto histories and Schneider Electric end November 26. The
heatmap has quotes for 1,609 of 1,618 constituents. The Market Brief and weekly
commentary use returns from the saved snapshot.

Twelve of 13 sovereign yields end November 27. Japan’s Ministry of Finance
series ends November 26. The paired yield curves use November 25 for the US
and November 26 for Canada. Published 52-week yield ranges were rechecked and
manual closes were cross-checked with Trading Economics. South Korea raised
its policy rate to 3.25% and Indonesia to 6.00%. South Africa held at 7.25%.
OPEC’s feed and XML archive returned HTTP 403. The last verified basket quote
remains dated October 22.

The BEA’s second estimate put Q3 US growth at 4.3% annualized. Initial jobless
claims fell to 189K from a revised 202K. All 17 international series and six
emerging-economy feeds were checked. Australia’s October headline CPI rose to
4.9% from 4.3%. Mexico’s Q3 GDP grew 0.9% QoQ after a revised 1.6% in Q2. Its
original unemployment rate reached 3.0% in October, and Chile’s reached 10.0%
in the August–October rolling quarter.

Vantage AI adds Dell’s $22.0B in quarterly AI-optimized server revenue. The
November 19 Census BTOS cycle remains the latest published cycle.

Validation passed for 151 Node tests, 29 Python tests, scoped ESLint, sovereign
yield checks, provider-to-display reconciliation and the production static
export. The deployment dependency gate passed with eight moderate findings.

## Week ending November 20, 2026

The weekly snapshot uses Vancouver dates. Yahoo Finance returned November 20
observations for all 13 equity indices, 16 ETFs, nine commodity futures and six
currency series. All 28 AI stock and 12 comparison-index histories refreshed.
Schneider Electric and all four crypto histories end November 19. The heatmap
has quotes for 1,609 of 1,618 constituents. The Market Brief uses the saved
weekly returns and identifies the crypto observation date.

Twelve of 13 sovereign yields are dated November 20. Japan’s Ministry of
Finance series ends November 19, the date also used for the paired US and
Canadian yield curves. The manual quotes use published daily histories and
independent Trading Economics cross-checks. The 52-week yield ranges were
reviewed against Investing.com. OPEC’s feed and XML archive returned HTTP 403,
so the basket keeps its last verified October 22 observation and a November 20
refresh note.

FRED, Bank of Canada, Statistics Canada, Eurostat and India CPI were verified.
US initial claims rose to 203K from a revised 202K. Canada’s October headline
CPI held at 3.1% and September retail sales rose 0.8% month over month. Euro-area
HICP rose to 4.0% and UK CPI to 3.6%. All 17 international series were verified,
including the two Korean FRED histories on retry. Australia’s October CPI is
scheduled for November 25, so the feed remains capped at September. The six
emerging-economy APIs refreshed, with Malaysia Q3 GDP at 5.5%. Reviewed reports
also added Bangladesh October inflation and April–June GDP, and Chile Q3 GDP
with revised earlier quarters.

Vantage AI updates NVIDIA Data Center revenue to $107.6B and cites Anthropic’s
final prospectus for its $17.0B September-quarter revenue. Census BTOS cycle
202623 was released November 19, with an October 19–November 1 reference period
and a November 2–15 collection period. Current national use is 25.0% and expected
use is 28.2%. The seven firm-size estimates are 23.4, 25.3, 27.8, 28.1, 33.1,
35.3 and 44.0%.

Validation passed for 151 Node tests, 29 Python tests, scoped ESLint, sovereign
yield checks, provider-to-display reconciliation and the production static
export. The deployment dependency gate passed with eight moderate findings.

## Week ending November 13, 2026

Refreshed all 13 equity indices, 16 ETFs, nine commodity futures, six currency
series, 28 AI stocks and 12 AI comparison indices through November 13. Crypto
histories end November 12 and retain that date. The heatmap has quotes for 1,609
of 1,618 constituents. Weekly commentary and headlines reconcile to the saved
snapshot. All 13 sovereign quotes are current: 12 end November 13; Japan's
official feed ends November 12. Published daily histories, independent Trading
Economics cross-checks and 52-week yield ranges were re-read. Both country yield
curves use paired November 12 official observations.

FRED, BoC, StatCan, Eurostat and India CPI source checks succeeded. October India
CPI is 6.09% YoY after 5.54%; the production build rechecked it November 14.
US claims are 200K for November 7 after a revised 191K. October PPI is 6.52% YoY
from the seasonally adjusted index, distinct from the BLS 6.5% unadjusted headline.
October US CPI rose 0.4% MoM, but its annual rate is unavailable because October
2025 observations are missing; the annual-rate card retains September explicitly.
UK GDP now uses the November 12 PN2 first estimate: Q3 growth of 0.7% QoQ after
0.5%. The older QNA feed still ends in Q2. Australian CPI remains capped at
September, with October scheduled for November 25. Fifteen international adapters
succeeded; the two Korean FRED CSV requests timed out and retain their dated
observations. Six emerging API series were refreshed, and Mexico's November 9 CPI
release adds October's 3.75% reading. Other curated releases keep their own dates.

Vantage AI uses Anthropic's November company IPO fact sheet for reported Q3
revenue of $17.0B. Census adoption now uses cycle 202622, released November 5:
October 5–18 reference period, October 19–November 1 collection, 24.2% current
use and 27.6% expected use. The seven firm-size readings are 22.8, 23.4, 25.3,
29.2, 33.2, 40.0 and 44.1%. In the current workbook, question 7 / answer 1 is
current use and question 28 / answer 1 is expected use; identify the question
text as well as its ID when refreshing. OPEC returned HTTP 403 and retains its
October 22 assessment with a November 13 failure note.

Validation: 151 Node tests, 29 Python tests, scoped ESLint, sovereign-bond
validation, provider-to-display reconciliation and the webpack production static
export passed. Dependencies and visual styling were unchanged.

## Week ending November 6, 2026

Updated Yahoo equity indices, ETFs, commodity futures, currencies, 28 AI stocks and 12 AI
comparison indices through November 6. The four crypto histories end November 5.
The heatmap has quotes for 1,609 of 1,618 constituents. The weekly briefing uses the
saved returns and identifies the coverage dates.

FRED and Statistics Canada match the November 6 labour releases. US payrolls rose
165K in October after a revised 60K gain in September, and unemployment fell to 4.1%.
Canadian employment was little changed at −4.7K and unemployment rose to 6.7%.
[Bureau of Labor Statistics](https://www.bls.gov/news.release/archives/empsit_11062026.htm) ·
[Statistics Canada](https://www150.statcan.gc.ca/n1/daily-quotidien/261106/dq261106a-eng.htm)

The Bank of Canada, Eurostat and official India CPI refreshes succeeded. Japan’s
Statistics Dashboard was reachable and now shows September unemployment at 2.4%.
Two South Korean FRED CSV requests timed out, so those series retain their last
verified observations. Six emerging-economy API series were checked. The curated
supplement incorporates October CPI for Vietnam, Indonesia and Chile, Indonesian Q3
GDP and its August unemployment observation. Sources and release dates are stored
with each series.

Twelve of 13 sovereign quotes are dated November 6. The Japan Ministry of Finance
feed ends November 5. Both yield curves pair November 5 official observations.
Investing.com histories and published 52-week ranges were rechecked, with separate
Trading Economics cross-checks for the manually maintained quotes. OPEC returned
HTTP 403 and retains its October 22 assessment.

Validation passed for 143 Node tests, 29 Python tests, scoped ESLint, the sovereign
bond checks, and the production static export. Its November 7 India CPI check
verified the same September observation. The deployed dependency gate passes
with eight existing moderate development-tool findings.

## Refresh — November 5, 2026

Published snapshot dates use America/Vancouver. Refreshed all configured Yahoo markets,
28 AI stocks, 12 AI comparison indices, and the 1,618-constituent heatmap; 1,608
constituent quotes are available. Markets and AI end November 5; the returned crypto
histories end November 4 and keep that date. Weekly commentary uses the saved rolling
weekly returns, rather than implying a completed Friday briefing.

FRED, BoC, StatCan, Eurostat and India CPI checks succeeded. International adapters
refreshed 12 of 17 measures, and the six emerging API measures were refreshed. Three
Japanese HTTP 403 responses and two Korean timeouts retain their prior observations
and explicit failure notes. Curated emerging releases keep their own October 30 or
November 1 review dates. Eurostat unemployment now requests 49 periods to preserve
three full years even when its time dimension extends past the last published reading.
The Economy coverage remains 51 indicators and two yield curves.

All 13 sovereign quotes are dated November 5. Published Investing.com histories supplement
the feeds; independent Trading Economics cross-checks retain their own dates, including
November 6 Asian observations, and are never used as historical return anchors. Published
52-week yield ranges were re-read. US/Canadian curves use paired November 4 official data.

New reviewed material:

- [US claims, November 5](https://www.dol.gov/ui/data.pdf): 189K for the week ending October 31; previous week revised to 195K.
- [Bank of England, November 5](https://www.bankofengland.co.uk/monetary-policy-summary-and-minutes/2026/november-2026): Bank Rate increased to 4%.
- [China policy framework, Reuters November 2](https://www.investing.com/news/economy-news/chinas-shift-to-new-policy-rate-signals-easier-funding-conditions-4989818): overnight reverse repo replaces the seven-day policy anchor; the different tenors are not treated as a like-for-like rate change.
- Final October S&P Global / HSBC PMIs, via linked Trading Economics series: US manufacturing 54.9, services 56.1; Canada 49.6 and 48.1; India 54.7 and 55.8; Taiwan manufacturing 54.9; Korea 51.3. These replace flash or September observations but remain excluded where three-year history is unavailable.
- [Challenger, November 5](https://www.challengergray.com/blog/october-layoffs-at-three-year-low-seasonal-hiring-plans-up-26/): October AI-attributed cuts, cumulative figures and chart updated. Other curated AI research keeps each item's source date.

OPEC returned HTTP 403 again. The October 22 owner-supplied basket assessment remains
with its actual date and a November 5 failure note. India CPI defaults to Vancouver time,
so an evening build cannot give the shared Global Economy label tomorrow's UTC date.

Validation: 104 Node tests, 29 Python tests, TypeScript, scoped ESLint, sovereign-bond
validation and production static export including Open Graph and CSP generation.
The deployment's high-severity dependency gate passes; npm reports eight existing
moderate development-tool findings. Dependencies were not changed in this refresh.

## India CPI addition — November 2, 2026

India now appears in Global → Inflation, bringing the display to 51 indicators and two
curves. The current national combined headline rate is 5.54% YoY for September 2026,
after 4.83% in August (+0.71pp), verified against the [official monthly release](https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2322244&lang=2&reg=48).

`npm run fetch:india-cpi` reads the official MoSPI public MCP service, with the official
CPI API as a secondary transport. `npm run build` automatically runs it through `prebuild`,
so local weekly refreshes and GitHub Pages deployments both check the source. No API key,
paid provider, spreadsheet dependency or browser scraping is required. TLS verification
stays enabled. The MCP route also avoids the legacy TLS negotiation problem seen with
some clients on the direct API host.

The exact series is All India / Combined / CPI General / published year-on-year inflation.
Filters are pinned separately for each base year: national state code 99 for 2012 and 1 for
2024, combined sector 3, general group 0 (2012) or general division 0 (2024). Returned names,
bases, dimensions and pagination are checked. The fetcher rejects conflicting/duplicate
months, missing readings, future dates, mismatched geography or subgroups, index-vs-rate
confusion and a regressing latest observation. It reconciles reported inflation with the
exact prior-year index within each basket, allowing for published index rounding.

The saved snapshot retains 48 consecutive monthly **reported headline rates**, October
2022–September 2026. This is not a reconstructed constant-basket series. The source's 2012
basket ends in December 2025 and its 2024 basket's reported inflation begins January 2026.
New-basket 2025 index levels have no published YoY inflation and are never converted into
synthetic transition-year rates. Instead, the genuinely reported older headline observations
remain in their own chart segment. Main charts and table sparklines do not connect across
January 2026. The three-year view has a labelled measurement-break marker and a visible
comparability note, following [MoSPI's explanation](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2291051&lang=1&reg=1).

`india-cpi-data.json` keeps the source rows, successful review date, last attempt date,
transport status and display record. Writes are atomic. If fetching or validation fails,
`--allow-cached` revalidates the saved source rows and retains the original observation and
successful review dates; the chart shows a source-availability note and the build logs a
warning. A cache older than 45 days cannot silently carry another production build. The
usual monthly release timetable is checked with a short publication/holiday grace period.
Latest readings remain subject to publisher revisions; no upstream service can guarantee
availability on every attempt.

Validation: 99 Node tests, 29 Python tests, scoped ESLint, TypeScript and the production
static export passed, including a live MoSPI fetch through the automatic prebuild hook.

## Week ending October 31, 2026

Content-only refresh; the existing design is preserved. Exchange closes are October 30,
crypto October 31. Provider retrieval completed November 1, so the shared retrieval label
can differ from the observation and briefing dates. Yahoo, FRED, BoC, StatCan, Eurostat,
sovereign yields, AI prices and the 1,618-stock heatmap were refreshed; seven missing
constituent quotes remain unavailable. Weekly prose reconciles to the final saved quotes.

Economy now offers **50 indicators and two curves**, after applying a shared three-year
history gate in `economy-view.ts`. US has 10 eligible indicators; Canada has nine. Histories
must be chronological, unique, finite and span three calendar years, with sufficient recent
observations for their cadence: 156 weekly, 36 monthly, or 13 quarterly. One unpublished
monthly observation can remain absent; values are never interpolated. The existing October
2025 gap in US CPI/unemployment remains visible. The check applies to all coverage views
and both yield-curve tenors before rendering. Short source snapshots stay available for
provenance but cannot enter the displayed series.

Backfills: US/Canadian monthly fetches now retain four or more years, weekly claims and
energy approximately four, quarterly tax receipts 16 quarters, and paired yield curves up
to 48 month-end readings. China manufacturing PMI has 37 monthly observations, October
2023–October 2026, from the [2024](https://www.stats.gov.cn/english/PressRelease/202411/t20241115_1957434.html),
[2025](https://www.stats.gov.cn/english/PressRelease/202511/t20251103_1961770.html) and
[2026](https://www.stats.gov.cn/sj/zxfbhjd/202610/t20261031_1965718.html) NBS tables.

Excluded until sufficient comparable source history is verified: eight other PMI series;
Australian complete monthly CPI; Vietnam, Indonesia, Bangladesh and Chile's supplied
measures; and Mexican CPI/unemployment. Mexico GDP now uses 15 quarters from Q1 2023 through the Q3 2026 advance estimate, all from Graph 1 of the [October 30 INEGI release](https://www.inegi.org.mx/contenidos/saladeprensa/boletines/2026/pibo/pib_eo2026_10.pdf), replacing the lagging FRED mirror.
The alternative Mexican OECD/FRED CPI series ends in July 2024 and is unsuitable as a
current replacement; the unemployment mirror failed. Australia's complete CPI starts in
April 2025 in the returned source; the earlier monthly indicator is not spliced into it.

Reviewed new releases include [US Q3 GDP](https://www.bea.gov/data/gdp/gross-domestic-product),
[euro-area Q3 GDP](https://ec.europa.eu/eurostat/web/products-euro-indicators/w/2-30102026-ap),
[October 28 BoC policy](https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/),
[October 28 Fed policy](https://www.federalreserve.gov/newsevents/pressreleases/monetary20261028a.htm),
and the Alphabet, Microsoft, Amazon and SK hynix earnings linked alongside their updated
AI figures. Distinct revenue, run-rate, cloud-backlog and capex definitions remain explicit.

Source exceptions: OPEC HTTP 403 retains the owner's October 22 export with its real date;
Japanese statistics HTTP 502 and Korean FRED failures retain five previously verified
October 27 records, explicitly noted in their descriptions. The other 12 international
series were refreshed from the existing official adapters. Six emerging feeds and the new Mexican GDP release were reviewed November 1; the other 13 curated measures retain their October 30 review dates. Manual sovereign closes/ranges and independent cross-checks are
recorded in `bonds-manual.json` and `bond-ranges52w.json`; country curves use paired
October 29 official readings, while Markets uses October 30 quotes where available.

Validation: 98 Node tests, 20 Python tests, sovereign-bond validation, scoped ESLint and
production webpack static export (including OG generation) passed. Browser checks confirm
Mexico GDP's three-year window and the 50-indicator/two-curve coverage.

## Week ending October 24, 2026

The market snapshot was refreshed October 24 in America/Vancouver time. Exchange quotes
mostly end October 23; Taiwan's latest equity observation is October 22 and crypto observations
extend to October 24. All five macro providers, the bond feeds, the AI quote patch and the
1,618-constituent heatmap were refreshed. Seven missing constituent quotes remain null.

New reviewed releases and transformations:

- [DOL October 22 claims](https://www.dol.gov/sites/dolgov/files/OPA/newsreleases/ui-claims/20261613.pdf):
  194K initial claims for October 17; the prior week was revised to 200K.
- [Statistics Canada October 23 retail release](https://www150.statcan.gc.ca/n1/daily-quotidien/261023/dq261023a-eng.htm):
  August sales increased 1.2% MoM in both nominal and volume terms. The existing card uses
  5.4% nominal YoY from WDS, after 5.1% in July; September's advance estimate is not a final observation.
- October 23 flash PMI: US manufacturing 56.0 and services 57.9; India manufacturing 54.9
  and services 56.2. Added October history points without overwriting September finals.
  Sources: [S&P Global US commentary](https://www.spglobal.com/market-intelligence/en/news-insights/research/2026/10/us-flash-pmi-signals-sustained-strong-growth-but-also-further-inflation-uplift-in-october),
  [US manufacturing](https://tradingeconomics.com/united-states/manufacturing-pmi),
  [US services](https://tradingeconomics.com/united-states/services-pmi), and
  [Reuters India survey report](https://www.marketscreener.com/news/india-october-business-growth-hits-4-month-high-hiring-stalls-pmi-shows-ce785cded189fe23).
- [Census national workbook](https://www.census.gov/hfp/btos/downloads/National.xlsx) and
  [employment-size workbook](https://www.census.gov/hfp/btos/downloads/Employment%20Size%20Class.xlsx):
  `Response Estimates`, column `202621`; question 7 / answer 1 supplies current use and
  question 24 / answer 1 supplies expected use. National values are 24.6% and 28.6%.
  Employment-size A–G current estimates are 24.3, 22.6, 24.6, 26.0, 29.0, 35.3 and 43.6%.
  `Collection and Reference Dates` gives September 21–October 4 reference dates, October 5–18
  collection dates, and October 22 publication. The workbook's current wording is SI,
  formerly AI; the chart discloses this instead of implying a newly verified comparable trend.
- [Reuters October 19 report via Euronext](https://live.euronext.com/en/financial-news/exclusive-openai-seeks-accelerate-fundraising-ahead-anthropic-ipo-sources-say):
  replaced the earlier OpenAI ~$70B figure with ~$50B annualized revenue, net of partner shares;
  the newer $70B year-end number is a forecast. Anthropic's card now uses reported Q3 revenue
  of $16.8B, not the older annualized headline. Prospective OpenAI funding talks are excluded
  from announced-round totals. SK hynix Q3 is scheduled for October 28; Q2 remains displayed.
- [Bank of Korea October 22 decision](https://www.bok.or.kr/eng/bbs/E0000627/view.do?nttId=11065824&menuNo=400022):
  3.00% unchanged. [FRED DFF](https://fred.stlouisfed.org/series/DFF) confirms the separate daily
  US effective rate of 3.88% for October 22; the economic card retains its September monthly average.

`bonds-manual.json` records October 23 historical-table closes and independent Trading Economics
checks. Newly read rows supersede revised provider history where applicable; period moves still
require same-source dated anchors, and missing annual comparisons remain unavailable. US and
Canada country curves use paired official October 22 observations, distinct from October 23
Markets quotes. The South African daily feed fell back to monthly data, so a verified October 23
close supplements it. OPEC returned HTTP 403; September 29 remains its latest verified quote,
with an October 24 review and an explicit unavailable-source note.

Validation: provider-to-display reconciliation, 35 unique dated economic histories, aligned AI
daily/weekly grids, weighted sector returns and missing coverage, 13 sovereign yields/policy
rates, TypeScript, all 71 existing tests, scoped lint and production static export passed.
Rendered review covered the homepage, Markets, Vantage AI, global Economy, US and Canada.
The heatmap, Census size chart, US services PMI, India manufacturing PMI and Canadian retail
chart rendered with the new values. The India chart's 3M control retained the October flash
endpoint; no page overflow or runtime errors were observed in the inspected views.

Bond comparison repair: re-read daily Investing.com history from October 2025 through
October 23, 2026 for all 11 manually verified markets. This supplies the 11 missing annual
anchors and three missing monthly anchors without treating weekly bars or monthly averages
as daily closes. Existing stored daily observations agreed with the newly read history.
`periodMoves` now deduplicates dates before selecting the previous session, so appending
the verified headline cannot manufacture a zero daily move. Monthly charts use the newly
verified daily month-end closes where available. The bond validation gate now rejects a
verified snapshot lacking any of its three comparison anchors.

---

## Data architecture

**Four active upstream services are wired in, plus two provider scaffolds.** All API keys live in
`.env.local` (gitignored). Refresh any provider via `npm run fetch:<provider>`. Every fetcher writes
its raw output to `src/lib/<provider>-data.json` (these dumps are gitignored — regenerable, consumed
into `site-data.ts`) and the values are then patched into `src/lib/site-data.ts`.

### Live data providers

| Provider | Tier | Coverage in this app | Refresh cmd | Key in .env.local |
|---|---|---|---|---|
| **Yahoo Finance** (via `yfinance` Python) | Free, no key needed | 12 equity indices, 9 commodities, 4 crypto, 6 FX pairs, and 1,618 heatmap constituents | `npm run fetch:yahoo`; `npm run fetch:heatmap` | — |
| **FRED** (St. Louis Fed) | Free | US macro data, six non-Canadian sovereign 10Y series, and the US 30Y (DGS30) | `npm run fetch:fred` | `FRED_API_KEY` |
| **Bank of Canada Valet** | Free | Bank of Canada policy rate, Canadian CPI, and daily Canada 10Y + long-term benchmark yields | `npm run fetch:boc` | — |
| **Statistics Canada WDS** | Free | Canadian employment, trade, retail sales, government revenue, and GDP (quarterly + monthly) | `npm run fetch:statcan` | — |
| **Eurostat** | Free | Euro-area GDP growth and HICP inflation | `npm run fetch:eurostat` | — |
| **Twelve Data** | Free 800/day, 8/min | **Scaffold only** — proven working, not wired into dashboard yet | `npm run fetch:twelvedata` | `TWELVEDATA_API_KEY` |
| **Finnhub** | Free 60/min | **Scaffold only** — proven working, not wired into dashboard yet | `npm run fetch:finnhub` | `FINNHUB_API_KEY` |

### Fetcher scripts

- `src/lib/fetch-yahoo.py` — uses `./.venv/bin/python3` (venv created by `npm run fetch:yahoo:setup`). Returns 1-year daily history per index, computes daily/1W/1M/YTD changes + 52W range + 52-pt sparkline. Output: `src/lib/yahoo-data.json`.
- `src/lib/build-catalogue.py` — turns the index membership workbook into the heatmap constituent catalogue (top 250 per index, renormalised weights, resolved Yahoo symbols). Output: `src/lib/heatmap-catalogue.json`. See [The heatmap pipeline](#the-heatmap-pipeline).
- `src/lib/fetch-sectors.py` — incremental, rate-limit-aware sector + company-name resolver. Output: `src/lib/heatmap-sectors.json` (**committed** — a cache, not a regenerable dump).
- `src/lib/fetch-heatmap.py` — batch weekly % change for every catalogue constituent. Output: `src/lib/heatmap-data.json`.
- `src/lib/gen-ticker-names.py` — regenerates `src/lib/ticker-names.ts` from the catalogue + sector cache.
- `src/lib/fetch-fred.mjs` — reads `FRED_API_KEY` from `.env.local`, fetches US macro series and foreign 10Y yields, and preserves full dates for weekly claims. Output: `src/lib/fred-data.json`.
- `src/lib/fetch-boc.mjs` — fetches Canadian policy, CPI, and 10Y yield data from the Bank of Canada Valet API. Output: `src/lib/boc-data.json`.
- `src/lib/fetch-eurostat.mjs` — fetches euro-area GDP growth and HICP inflation from the Eurostat dissemination API. Output: `src/lib/eurostat-data.json`. **Three traps, all verified against the API:** the euro-area geo code is `EA21` (EA19/EA20 are earlier compositions and return an EMPTY result, not an error); HICP lives in `prc_hicp_minr` with dimension `coicop18`, because the Feb 2026 switch to ECOICOP ver.2 froze the old `prc_hicp_manr` at 2025-12 while it still answers 200; and JSON-stat omits missing cells entirely, so a period listed in the time index may carry no observation — the euro-area aggregate often trails its member states by weeks.
- `src/lib/fetch-statcan.mjs` — fetches Canadian macro series from Statistics Canada. Output: `src/lib/statcan-data.json`.
  Canada GDP is sourced here rather than from FRED: FRED's OECD mirror (`NAEXKP01CAQ657S`) carries the
  same figure but lags StatCan's own release by ~2.5 weeks (Q1 2026 was published May 29 and reached
  FRED June 15). Quarterly GDP is table 36-10-0104 (vector 62305752) as a plain, **not annualised**,
  QoQ % — that is what the card has always shown, and computing it this way reproduces the OECD
  figure exactly. Monthly GDP by industry is table 36-10-0434 (vector 65201210) as MoM %, and runs
  ~4 months ahead of the quarterly series.
- `src/lib/fetch-twelvedata.mjs` — scaffold demo: batch-quotes 8 US ETFs (SPY/QQQ/IWM/EFA/EEM/TLT/GLD/USO). Exported helpers: `td(endpoint, params)`. Output: `src/lib/twelvedata-data.json`.
- `src/lib/fetch-finnhub.mjs` — scaffold demo: fetches Magnificent 7 quotes + profiles + this-week US economic calendar. Exported helpers: `quote/profile/earningsHistory/economicCalendar/ipoCalendar/companyNews`. Output: `src/lib/finnhub-data.json`.

### What each future provider is good at

- **Twelve Data** → backup for Yahoo (international indices, forex, crypto); intraday data. Note: **does NOT have sovereign bonds or PMI**.
- **Finnhub** → company fundamentals (market cap, P/E, EPS), earnings history + transcripts, economic calendar with impact ratings, IPO calendar, insider transactions, company news with sentiment. **Best use case here: power blog-post research and a "this week" macro events widget.**

### Euro-area series: use Eurostat, not FRED

FRED carries euro-area aggregates but several were **discontinued in 2023 and still
return HTTP 200 with stale data** — `LRHUTTTTEZM156S` (unemployment, ends 2023-01),
`EA19PRINTO01GYSAM` (industrial production, 2023-10) and `XTEXVA01EZM667S` (trade,
2023-04). Nothing about the response signals this. Eurostat is the live source for
euro-area statistics. FRED remains fine for the ECB policy rates (`ECBDFR`,
`ECBMRRFR` — both daily and current) if those are ever added.

### What's still manually curated

- **PMI indicators** — licensed S&P Global series are updated manually each month.
  The macro-snapshot PMI tile deliberately uses **China's NBS official manufacturing
  PMI**, not the J.P.Morgan Global Composite PMI it previously showed. The JPM/S&P
  global series has no free feed and its monthly press release is not publicly
  retrievable, so that tile could be neither refreshed automatically nor
  independently verified, and it sat undated on the homepage a month after being
  superseded. NBS publishes free and monthly on the last day of each month.
  Don't reinstate a global composite unless a checkable source comes with it.
- **China and India GDP cards** — updated from official NBS and MoSPI releases until dedicated adapters are added.
- ~~**Index P/E (`pe`, `pe10yAvg`)**~~ — **REMOVED.** These were never sourced. An audit traced
  them to the commit that renamed `mock-data.ts` → `site-data.ts`, i.e. they arrived with the
  original mock dataset, and no fetcher ever wrote a `pe` field. They were also undated, sitting
  beside a price that refreshes weekly, and drove a "Valuation" column that computed a
  variance-vs-10-year-average from them. Yahoo publishes **no** P/E for an index — verified across
  all thirteen symbols, where `trailingPE`, `forwardPE`, `priceToBook` and `trailingEps` all come
  back empty — so there was nothing to wire up either. The fields, the 22 values and the column
  are gone; the equity table now shows 30-day realized volatility there, which IS computed from
  real closes. Don't reinstate index multiples without a provider that actually publishes them.

Heatmap weekly changes use dated Yahoo Finance closes. Missing quotes are stored as `null`, rendered as
`N/A`, and excluded from sector-return calculations; they must never default to a neutral 0% change.

---

## The heatmap pipeline

The weekly refresh runs stages 3 and 4. Stages 1 and 2 run when index membership changes.

| # | Command | Reads | Writes |
|---|---|---|---|
| 1 | `npm run build:catalogue` | `data/index-constituents.xlsx` | `src/lib/heatmap-catalogue.json` |
| 2 | `npm run fetch:sectors` | the catalogue | `src/lib/heatmap-sectors.json` |
| 3 | `npm run fetch:heatmap` | the catalogue | `src/lib/heatmap-data.json` |
| 4 | `npm run patch:heatmap` | all three | the heatmap section of `site-data.ts` and `heatmap-return-history.json` |

**Tile return charts** plot the one-week percentage moves from the saved heatmap snapshots.
They include six archived publications from Oct 24 through Nov 27, 2026, with each source
revision recorded in `heatmap-return-history.json`. The patch step adds the latest refresh
under its newest included close date and replaces a rerun on the same date. It keeps the
12 most recent snapshots and the last snapshot from each of the 12 most recent observed
weeks. It uses the same sector aggregates and exchange-qualified
symbols as the tiles. Missing quotes leave gaps and the plotted dates identify snapshots.

**Membership and weights** come from `data/index-constituents.xlsx` — published index weights for all
11 indices, so tile area is the real index weight rather than a hand-tuned estimate. Two of the
workbook's sheets are whole-market listings rather than index membership (TAIEX 1,093 rows, KOSPI
829), and the S&P 500's tail falls under the treemap's `visibleMin`, so `build-catalogue.py` cuts
every index to its top 250 names by weight and renormalises to 100%. Coverage stays ≥91% of each
index's weight (TAIEX ~96%, KOSPI ~97%, S&P 500 ~91%); the other eight indices are carried whole.

**Sectors** come from Yahoo, mapped to one 11-sector taxonomy shared by every index. Each index used
to carry its own ad-hoc sector set (`Luxury`, `Trading`, `Banks`, `Internet`), which made two
heatmaps impossible to compare. `heatmap-sectors.json` is a **committed cache, not a feed** — sector
membership is near-static, so the fetch is incremental and a normal weekly refresh resolves nothing.

> Yahoo rate-limits the per-symbol profile endpoint hard: ~3 req/s sails through ~800 symbols and
> then earns a multi-minute global 429 that fails everything after it. `fetch-sectors.py` paces at
> ~1 req/s, checkpoints every 50 symbols, and never caches a throttled symbol — so an interrupted
> run resumes rather than restarting, and re-running picks up exactly what is still missing. A cold
> run over the full catalogue takes ~20 minutes.

**Yahoo symbols** are resolved once, in the catalogue, and carried through to each tile as
`HeatmapStock.yahoo`. The exchange conventions are not reproducible from a bare ticker — an LSE
trailing dot is dropped (`BA.` → `BA.L`) while an interior dot becomes a dash (`BT.A` → `BT-A.L`),
and HK codes are stored 5-digit but quoted 4-digit (`00700` → `0700.HK`) — so deriving them a second
time in TypeScript for the tile's click-through was a standing source of drift. `SYMBOL_OVERRIDES`
in `build-catalogue.py` covers the four the rules cannot reach (`BRKB` → `BRK-B`, `QGEN` →
`QIA.DE`, `STLAM` → `STLAP.PA`, `MT` → `MT.AS`).

---

## Major datasets in `site-data.ts`

| Export | What it powers |
|--------|----------------|
| `EQUITY_INDICES` | The 13 equity indices on /markets, each with price, return, range, volatility, and sparkline fields |
| `BOND_YIELDS` | 10Y govt bonds for US, DE, GB, CA, JP, IN, KR, AU, ZA with daily/1M/1Y moves and a 12-point trend |
| `POLICY_RATES` | Latest headline central-bank policy rate for the same nine bond-table countries; no history by design |
| `YIELD_CURVES` | US and Canada long-end curves — two tenors with up to 48 monthly observations plus the spread in bp. **Regenerated wholesale** by `patch-site-data.mjs`; hand edits are overwritten |
| `COMMODITIES` | Brent, WTI, Gold, Silver, Copper, Aluminum, Iron Ore, Soybeans, Natural Gas (9 total) |
| `CRYPTO` | Bitcoin, Ethereum, Solana, BNB spot prices (typed `CryptoAsset[]`, not `Commodity[]`) |
| `FOREX_RATES` | US Dollar Index + EUR / GBP / JPY / CAD / INR vs USD |
| `HEATMAP_INDICES` | 11 regional heatmaps with 1,618 constituent rows and explicit missing-quote handling |
| `ECONOMIC_INDICATORS` | All economic-dashboard cards. Categories: `pmi`, `growth`, `employment`, `inflation`, `energy` |
| `MACRO_SNAPSHOT` | The 6 hero tiles on /dashboard top (also reused on the homepage) |
| `EXTERNAL_COMMENTARY` | 6 curated external headlines on the homepage, linking to Reuters/Bloomberg/FT/WSJ/Economist/MarketWatch |
| `BLOG_POSTS` | Published article metadata, derived from `BLOG_ARTICLES` in `src/lib/blog-data.ts` and re-exported by `site-data.ts` |

### Economic indicators currently present
- **PMI:** US Composite PMI, China Manufacturing PMI, India Manufacturing PMI, Taiwan Manufacturing PMI, South Korea Manufacturing PMI, India Services PMI
- **Growth:** US GDP, Euro Area GDP, Canada GDP (quarterly + monthly), China GDP, India GDP
- **Employment:** US Initial Jobless Claims, US Unemployment Rate
- **Inflation:** US CPI, US PPI, Euro Area HICP
- **Energy:** Brent Crude Oil, Natural Gas (Henry Hub)

When adding a new indicator: append to `ECONOMIC_INDICATORS` with the right `category`, set
`isPositiveGood` correctly (e.g. unemployment, inflation, claims are `false`), and ensure `category`
is listed in the dashboard page's `CATEGORIES` array.

### Ticker name resolution
`src/lib/ticker-names.ts` exports `TICKER_NAMES: Record<string, string>` and
`getCompanyName(symbol, ticker?)`. Used by the heatmap tooltip to show "TD → TD Bank",
"0700.HK → Tencent Holdings", etc.

**Generated — do not hand-edit**; run `npm run gen:ticker-names`. The map is keyed by the
exchange-qualified Yahoo symbol rather than the bare ticker, because bare tickers collide across the
11 indices: `T` is AT&T in the S&P 500 but Telus on the TSX, `AIR` is Airbus on both the DAX and the
CAC, `MRK` is Merck & Co. in the US and Merck KGaA in Germany. The previous ticker-keyed map showed
the wrong company on those tiles.

---

## Key component behavior

### `MarketTicker.tsx` and `MarketBrief.tsx`

- The shared ticker appears directly below navigation on the homepage and Markets page. It shows the stored equity index and commodity levels and their daily percentage moves from the published snapshot.
- Vantage AI uses the same ticker with `AI_STOCKS`, starting with chip and equipment companies. The closes and one-day percentage changes both come from the published USD price series.
- The homepage Market Brief shows equity indices, 10-year government bond yields, AI stocks, and commodities and crypto. Its `1W move` column uses weekly returns for prices and basis points for yields. Quote dates are shown per group when shared and per instrument when they differ. The snapshot header uses `DATA_UPDATED_AT`.

### `MarketHeatmap.tsx`
- 11-index switcher — driven by `useState`
- ECharts treemap, **SVG renderer** (NOT canvas — canvas dropped text labels when the custom font wasn't ready at first paint). A `fontReady` state + `key={`${activeId}-${fontReady}`}` forces a clean remount once `document.fonts.ready` resolves.
- Treemap pinned to all 4 edges (`left/top/right/bottom: 0`), `visibleMin: 400` to skip unreadable micro-tiles
- Height fixed at 640px, label font 10px Space Mono
- Hover tooltip: ticker + **company name** + % change + sector weight (for stocks); missing quotes show `N/A`

### `EquityMarketsTable.tsx`
- The Last column includes a shared `RangeBar`: high, low and a marker for the current quote. ETFs, government yields, commodities, currencies and crypto use the same component.
- Yahoo ranges use daily closing observations over **52 calendar weeks**, including weekends for crypto. `market_ranges.py` requires near-full-year daily coverage; a short listing or sparse monthly history produces an unavailable range. These ranges do not change with the chart horizon.
- `bond-ranges52w.json` records separately reviewed, published 52-week benchmark yield ranges from Investing.com, including intraday observations. Each bond links to its range source and discloses its date in the tooltip. Yield ranges are percentages, not bond-price ranges. The current yield retains its own source/date. The patcher withholds a range if it ends before the current quote, is more than seven days ahead of that quote, or does not contain the current yield. Review this file during each weekly refresh.
- The OPEC chart uses daily observations for market returns and ranges and the latest assessment of each month for Economy. See [basket provenance](opec-basket.md) for dates, supplements and discrepancies.
- Import an updated export with `REFRESH_AS_OF=YYYY-MM-DD npm run fetch:opec -- --file /path/to/export.xml`. Both `BasketList` XML and the legacy numeric `Date.UTC` format are parsed without executing feed content. Invalid, conflicting, short or older history fails before replacing the saved data. Daily observations are retained for future ranges and period calculations.
- `node src/lib/patch-site-data.mjs --ranges-only` patches only range fields and provenance from the provider cache, preserving the published weekly prices, returns, histories, commentary and snapshot date. A normal patch also carries the range fields forward.
- Chart toggle in the header switches all sparklines simultaneously across the site-wide ladder (1W / 3M / YTD / 2Y / 3Y); sparkline color follows the trend of the *visible* window. 1W reads the six-point `daily` series rather than the weekly sparkline — see the ladder notes in CLAUDE.md

### `AIStockTable.tsx`

- All 28 AI listings use the shared `RangeBar` beneath the USD price, with two-decimal dollar highs/lows and a current-price marker. The range stays fixed when the chart horizon changes.
- Ranges use daily closes over 52 calendar weeks, converted to USD with the daily Yahoo FX history before calculating the extrema. Each stock carries its own range observation date and source. Insufficient daily history produces an unavailable range, rather than a shorter window labelled 52W.
- `node src/lib/patch-ai-stocks.mjs --ranges-only` updates only range fields/provenance from a fresh `fetch:ai` cache. It checks that each range contains the existing displayed price and preserves stock quotes, returns, shared daily/weekly grids, index comparison series and curated figures. The normal AI patch also writes the range metadata.

### `EconomicChart.tsx`

- The October 30 emerging-economy supplement adds 20 core series across Vietnam, Indonesia, Bangladesh, Malaysia, Brazil, Mexico and Chile, using `emerging-economy-data.json`. No new PMI series are added. Brazil uses pinned IBGE/SIDRA variables and national aggregates; Malaysia uses OpenDOSM CSVs; Mexico quarterly GDP now uses the October 30 INEGI release (including its complete historical graph), explicitly labelled QoQ, not annualized; Q3 2026 is marked advance.
- `python3 src/lib/fetch-emerging.py --reviewed-on 2026-10-30` refreshes seven API/CSV histories and combines thirteen manually reviewed official-release series from `emerging-economy-reviewed.json`. A later review date is blocked until those releases are reviewed. Future, stale, conflicting and nonadjacent headline comparisons fail validation; the snapshot is written atomically. `sourceReferences` preserves the earlier cited releases, and limited histories are visible beside their charts.
- Bangladesh has verified inflation and fiscal-quarter GDP through Jan–Mar 2026; recent comparable unemployment remains unavailable. The supplied Bangladeshi histories currently fail the three-year display minimum. Vietnam labour uses working-age quarterly observations. Indonesia labour uses Sakernas survey observations, with August 2026 the latest verified period. Brazil and Chile unemployment use rolling three-month windows, retained in periods and hover labels. No annual unemployment proxy or forecast fills the Bangladesh gap. Existing source definitions and the independently reviewed October 27 supplement remain intact.

- `/dashboard` combines Global, US and Canada using a top-of-page coverage toggle and the approved **Briefing & table** layout: compact `EconomyHeader`, scoped headline readings, category filters, a compact indicator table and a selected-indicator focus panel. The toggle updates the headlines, categories, rows, focus and country curve in place. Global opens with All selected and includes 51 eligible indicators plus both yield curves. US retains 10 eligible indicators plus its curve, and Canada nine plus its curve. `economy-view.ts` owns the existing scope rules and display formatting. Global category filters are Activity, Growth, Labour, Inflation, Rates and Energy; Consumption, Trade and Fiscal filters appear only in US and Canada. All includes every supplied indicator that passes the minimum three-year history check. The inflation category is labelled Inflation in all three views.
- Table rows and the focus panel show current level, units, reporting period, change versus the prior observation and a factual status. Percentage-rate changes use percentage points; US quarterly GDP explicitly retains its annualized basis, while Canada and euro-area GDP remain ordinary QoQ. Quarter-start dates display as reporting quarters.
- The focus panel shows the existing `ECONOMIC_CONTEXT` interpretation; Source & measurement expands inline with the full original description. Available-history low/high bars carry actual coverage dates and observation counts, without claiming a 52-week range. The duplicated bottom commentary wall is omitted. No fixed-height text scrollers hide notes. Yield curves remain in Rates, with their two series, date, spread and source notes.
- SVG line charts use actual UTC timestamps, including both monthly `YYYY-MM` and daily `YYYY-MM-DD` dates, rather than evenly spacing records with different cadences. PMI charts include the 50 no-change reference. Absolute lines use the brand color; delta colors follow `isPositiveGood`.
- Horizon tabs use the shared `ChartViewTabs` in its comfortable-size variant, filtered by `horizonsFor`. Windows anchor to each series' last observation; monthly series do not gain an unsupported 1W view. Category filtering changes the table rows and resets focus to the first applicable indicator; the scoped headline readings remain the page overview.
- Coverage is bookmarkable with `?view=us` or `?view=canada`; Global uses the base URL. Browser Back/Forward restores coverage. Supported categories stay selected across coverage changes; unsupported ones fall back to the first available category. Legacy `/us-economy`, `/canada-economy` and `/us-canada` routes forward to the combined page and are excluded from the sitemap.
- US and Canada retain the shared published update label from `DATA_UPDATED_AT`. Global includes both supplements and uses their most recent `reviewedAt`, formatted by `international-economy.ts`; this does not advance the market or AI snapshot.
- Global includes the euro area, UK, Japan, China, India, Australia, Germany, France and South Korea alongside the US, Canada, Malaysia, Brazil, Mexico and energy data. Short histories are omitted. The only coverage controls are Global / US / Canada; the separate More economies selector is removed. Old country query values fall back to the complete Global view. Each global row retains its country label, observation period and source. Yield-curve selections use country-specific IDs so US and Canadian curves cannot collide.
- `international-economy-data.json` adds 17 verified indicators to the original 35 (52 distinct series in total). UK, Japan, Australia, Germany and France each add real GDP, consumer inflation and unemployment. South Korea adds OECD/FRED real GDP and unemployment alongside its existing manufacturing PMI. Euro area, China and India reuse their existing verified indicators; headline counts reflect available coverage rather than inserting missing metrics.
- Refresh the supplement with `python3 src/lib/fetch-international.py --reviewed-on YYYY-MM-DD`. It reads public ONS, Eurostat, Japan Statistics Dashboard, ABS and FRED endpoints, validates timestamps, units, current/previous/delta reconciliation, staleness and single-series filters, and writes the snapshot atomically. Before a later refresh, review the explicit ABS CPI publication cap; an observation month is not its release date. No credentials are embedded.
- The first supplemental review is Oct 27, 2026. UK GDP uses revised QNA (not the older PN2 first estimate). UK unemployment retains the source’s rolling three-month labels. Germany’s provisional GDP flags remain visible. HICP is labelled as harmonised inflation, not national CPI. Japanese API attribution is retained. The October 31 review extends Australian CPI through September, released October 28; its complete monthly history is too short for display and is not spliced with the older indicator. Korean OECD/FRED reporting lag is explicit; the discontinued 2023 CPI series is excluded. Projections and unsourced series are not inserted.
- Supplemental interpretations and source links travel with their indicator rows; original `ECONOMIC_CONTEXT` and source data remain unchanged.

### `MacroSnapshot.tsx`
- Six homepage readings from `ECONOMIC_INDICATORS` cover CPI inflation, real GDP growth, and monthly job changes for the US and Canada. Each reading shows its reporting period and basis. US GDP growth is annualized QoQ, and Canadian GDP growth is QoQ.
- The Economy dashboard has its own scope-specific headlines in `EconomyDashboard`.

### Briefing status (was `PageHeader.tsx`)
- `PageHeader.tsx` has been **deleted** — no page had used it for some time.
- `BriefingHero` is the standard page header. It takes a `status` prop and renders the
  site-wide update label from `lib/briefing.ts`, derived from `DATA_UPDATED_AT` (maintained by
  `patch-site-data.mjs`). There is no per-page date prop and no "next briefing" date.
  - `status="updated"` (default) → `Last updated: <date>` — all data-driven pages.
  - `status="none"` → nothing — About and Blog.
- Economy, US and Canada use the compact `EconomyHeader`, with the same shared update label and coverage navigation.

---

## Status

**Done:**
- Original paper and green light theme and near-black and lime dark theme, with solid page backgrounds
- All three top-level pages with their datasets, charts, and tables
- Homepage market ticker, Market Brief, and US and Canada economic snapshot
- Eleven-index market heatmap with company-name tooltips and quote-coverage status
- 52W range column and YTD/52W chart toggle in the equity table
- PMI section + regional PMIs (China, India, Taiwan, South Korea) in the Economy dashboard
- The Ledger lists published articles; `/ledger/[slug]` exports each article with inline citations,
  a source list, article metadata and JSON-LD. Article URLs are included in the sitemap.
- Branded OG/social card (`opengraph-image.tsx`) + full `openGraph`/`twitter` metadata
- GitHub Pages deployment at [kunalkapoor.fyi](https://kunalkapoor.fyi/) via `.github/workflows/deploy.yml`. `next.config.ts` supports optional `NEXT_PUBLIC_BASE_PATH` for project-page hosting.
- Static export build passes cleanly

**Not yet built:**
- Real API integration layer — `src/lib/api/` is empty (fetchers patch into `site-data.ts` instead)
- Optional markdown/MDX content pipeline — current articles use typed content in `src/lib/blog-data.ts`
- Search, RSS, newsletter signup
- Mobile polish on the heatmap (treemap labels get tight on narrow screens)
- Repository-hosted data refresh automation and freshness alerts

### Chart windows

Every chart on the site — the economic cards, the yield curves, and the sparkline
columns in all five markets tables — offers exactly one ladder: **3M · 6M · YTD · 2Y · 3Y**,
defined once as `TimeHorizon` and exported as `CHART_VIEWS` from `chart-window.ts`.
There is no other option anywhere. The markets tables previously had their own
YTD/52W/3Y vocabulary; `ChartView` is now an alias of `TimeHorizon` so those call
sites still read naturally.

YTD is not a fixed length — it runs from January of the **series' own last point**,
so it needs 7 months of history in July and 2 in February (`horizonMonths`).

A card offers only the windows its data can actually fill (`horizonsFor`), on two
separate tests:

- **span** — the window must not be longer than the history. Most macro series hold
  ~36 monthly points, so nothing reaches 5Y; that tab used to be a relabelled 3Y.
- **point count** — the window must contain at least 2 observations. A quarterly
  series has one observation in a 3-month window, and one point draws no line, so
  quarterly cards legitimately show fewer tabs than monthly ones. A card whose
  latest point is January drops YTD for the same reason.

Note both are computed in **UTC**. Series dates are ISO, which JS parses as UTC
midnight; reading them back with local getters shifts the date a day west of
Greenwich into the previous month, which silently dropped January from YTD for
every viewer in the Americas.

To give a card a longer window, lengthen its series first — raise the fetcher's
`limit`/`months`/`keep` and the tab appears on its own. Any quarterly series needs
>= 13 points before 3Y is offered.
