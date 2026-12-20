## 1. Social post

A 1M-row CSV export used to take 14 minutes and block the page. It now takes 3 min 10 s and runs in the background.

Those numbers come from our test: 1 million rows, 12 columns, on the Team plan. Times on other plans or with more columns may differ.

What changes for your team:

- Exports are now a background job. Start one, keep working, and get the file when it's done.
- Files are kept for 7 days.
- Exports over 5M rows are still not supported.
- GET /v1/export was removed on 1 May. Use POST /v2/exports instead.

That last item is the one to check. If anyone on your team has a script, scheduled job or integration that still calls the old endpoint, it needs to move to the new one.

---

## 2. Customer email

Subject: CSV exports now run in the background (and the old endpoint is gone)

Hi [first name],

Large CSV exports no longer block the page. In our test, a 1M-row export with 12 columns on the Team plan went from 14 minutes to 3 min 10 s, and it now runs as a background job, so you can keep working while it finishes.

Three things to know:

- Files are kept for 7 days.
- Exports over 5M rows are still not supported.
- GET /v1/export was removed on 1 May. If any script or integration of yours still calls it, switch it to POST /v2/exports.

If your team automates exports, please check that your calls use the new endpoint.

[CTA: Update your integration to POST /v2/exports → link to docs]

Thanks,
[Name]

---

## 3. Changelog blurb

CSV export is now a background job: a 1M-row, 12-column export on the Team plan dropped from 14 min to 3 min 10 s and no longer blocks the page. Files are kept for 7 days, and exports over 5M rows are still not supported. GET /v1/export was removed on 1 May; use POST /v2/exports.

---

## Open questions

1. What's the docs link for POST /v2/exports? The email CTA and the social post need it.
2. Is the removal of GET /v1/export already live or still upcoming? You wrote "removed on 1 May" without a year. I wrote it in the past tense, so change it if it's a future date.
3. How does a user know an export has finished (a notification, an email, a status in the UI)? I left it out because it isn't in the notes.
4. What happens between 1M and 5M rows? I only reported the 1M test. If you have numbers for larger sizes, they'd help.
5. I left out the PM's line "fastest export in the industry". The notes have no comparison with other products, so I didn't use it. If there's a benchmark, send it and I'll add the conditions.

Draft ready for review—not published.
