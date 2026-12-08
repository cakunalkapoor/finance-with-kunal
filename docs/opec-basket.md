# OPEC Reference Basket

The Global Economy Energy section uses each month's last available daily assessment. The Markets table calculates period returns and its 52-week range from daily observations. All values are in US dollars per barrel.

The December 7, 2026 import used a site-owner-supplied OPEC XML extract covering September 18 through December 4. It added 31 daily observations, revised 16 overlapping October values, and retained the earlier history. The October 22 assessment was revised from $115.09 to $114.84. The most recent assessment is **$82.94 on December 4**, after **$85.08 on November 30**. October's final assessment was $115.64 on October 30.

Run `npm run fetch:opec` to refresh from the [official OPEC feed](https://www.opec.org/opec-basket-price.html), or use `npm run fetch:opec -- --file /path/to/export.xml` to import a full XML archive. For a partial extract, validate the observations and reconcile overlapping dates with the saved daily history before passing the merged archive to the importer.
