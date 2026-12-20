**Questions and flags first**

- **I did not use the PM's line** ("fastest export in the industry"). Nothing in the notes compares you with anyone else, so it can't be backed up. Cut it unless someone supplies a benchmark naming the competitors, versions and conditions.
- **"Removed on 1 May":** is that already done, or upcoming? I wrote it as already done, as the notes say "removed". Fix the tense and add the year if it's still ahead.
- **Test conditions:** the notes say Team plan, 12 columns, 1M rows. I don't know if the "was 14 min" figure was measured on the same data and environment as the new one. Marked below.
- Does this apply to every plan, or just Team?

---

**1. Social post**

A 1M-row CSV export used to take 14 minutes and block the page while it ran. It now takes 3 min 10 s and runs in the background.

That's what changed: CSV export is now a background job. In our test (1M rows, 12 columns, Team plan), the export went from 14 min to 3 min 10 s, and you can keep using the app while it runs. [CONFIRM FACT: test conditions: same data and environment for both runs?]

If your team pulls big exports for reports or hands them to other tools, you no longer have to leave a tab open and wait.

Three things to know:
- Exports over 5M rows are still not supported.
- Finished files are kept for 7 days.
- The old endpoint, GET /v1/export, was removed on 1 May. If a script or integration still calls it, move it to POST /v2/exports.

Details and the new endpoint docs: [LINK]

**2. Customer email**

Subject: CSV exports now run in the background (action needed if you use /v1/export)

Hi [Name],

Large CSV exports used to block the page. In our test of 1M rows and 12 columns on the Team plan, one took 14 minutes. Exports are now a background job, and the same test takes 3 min 10 s. [CONFIRM FACT: test conditions]

Before you rely on it:
- The old endpoint, GET /v1/export, was removed on 1 May. Anything still calling it needs to switch to POST /v2/exports.
- Exports over 5M rows are still not supported.
- Finished files are kept for 7 days, so download them within that window.

Update any scripts or integrations that call GET /v1/export: [LINK to POST /v2/exports docs]

[Sender name]

**3. Changelog blurb**

CSV export is now a background job: a 1M-row, 12-column export on the Team plan went from 14 min (blocking the page) to 3 min 10 s. Breaking change: GET /v1/export was removed on 1 May; use POST /v2/exports. Files are kept for 7 days, and exports over 5M rows are still not supported.

**4. Claims that still need a source**

- [CONFIRM FACT: test conditions] 14 min before versus 3 min 10 s now: same data, plan, columns and environment? Single run or an average? Is "3 min 10 s" the time to a finished file?
- [CONFIRM FACT] That the result holds on plans other than Team, and for other row counts or column counts. The post only claims what was tested.
- [CONFIRM FACT] Removal date (1 May) and year, and whether it has already happened.
- [CONFIRM FACT] Whether the 7-day retention applies to all plans.
- [CONFIRM FACT] How users get the file when the job finishes (notification, download link?). The notes don't say, and the post says only "runs in the background."
- Cut: "fastest export in the industry."

Draft ready for review—not published.
