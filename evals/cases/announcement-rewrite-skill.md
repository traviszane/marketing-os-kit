Write a social post, a customer email and a changelog blurb for this release. Readers are engineering managers and their teams.

Notes:
- CSV export is now a background job. 1M-row export: was 14 min and blocked the page, now 3 min 10 s and runs in the background (tested on the Team plan, 12 columns)
- exports over 5M rows still not supported
- old endpoint GET /v1/export removed on 1 May, use POST /v2/exports
- files are kept for 7 days
- PM comment: "this makes us the fastest export in the industry!!"
