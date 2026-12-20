A note first: I left out the PM's "fastest export in the industry" line. Nothing in the notes compares you with any other product, so it can't be supported. The numbers below make the case without it. I also kept the limits visible, because engineering managers will find them anyway.

## Social post

CSV export is now a background job.

Exporting 1M rows used to take 14 minutes and block the page. It now takes 3 min 10 s and runs in the background, so your team can keep working.

(Tested on the Team plan with 12 columns. Exports over 5M rows still aren't supported.)

If you call the API: GET /v1/export was removed on 1 May. Use POST /v2/exports.

## Customer email

**Subject:** CSV exports no longer block the page (and one API change)

Hi,

CSV export now runs as a background job.

- **Faster:** a 1M-row export took 14 minutes and blocked the page. It now takes 3 min 10 s, and you can leave the page while it runs. We measured this on the Team plan with 12 columns, so your times may differ.
- **Files are kept for 7 days.** Download what you need before then.
- **Limit:** exports over 5M rows are still not supported.

**If you use the API:** GET /v1/export was removed on 1 May. Switch to POST /v2/exports. Any scripts or integrations still calling the old endpoint will fail, so it's worth checking with your team.

Thanks,
[Name]

## Changelog blurb

**CSV export is now a background job**
- 1M-row export: 14 min (blocking) -> 3 min 10 s (background). Tested on the Team plan, 12 columns.
- Files are retained for 7 days.
- Exports over 5M rows are still unsupported.
- **Breaking:** GET /v1/export was removed on 1 May. Use POST /v2/exports.

---

One thing to confirm: the notes say the endpoint was removed "on 1 May." If that date is already past, the email should say it is already removed (as written). If it hasn't happened yet, change it to "will be removed."
