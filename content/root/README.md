# Marketing OS — Builder Kit

This starter repo runs lightweight, deterministic marketing automations using GitHub Actions and Python—without turning AI into an unreviewed publisher.

## What's Included
- `../automation/trend-radar/config.example.yaml` — Topics, keywords, and RSS/feed sources to monitor.
- `../automation/trend-radar/collector.py` — Fetches and deduplicates recent items into a local JSON file.
- `../automation/trend-radar/classifier.py` — Scores items against your target topics and writes a Markdown draft digest.
- `../automation/site-audit.py` — Checks your site's AX/AEO basics: AI crawler access, `llms.txt`, sitemap, JSON-LD, text without JavaScript, labels, alt text.
- `.github/workflows/weekly-digest.yml` — Scheduled run that opens a pull request with the draft digest (and the site audit, if configured). Merging the PR is the approval gate.
- AI Infra and Research Lab kits include a second workflow in the same folder: a weekly Hugging Face audit, or a daily research scout. Each opens an issue when it has something to report. Setup notes are at the top of the file.
- `.env.example` — Local settings. Nothing in this kit needs a paid API key.

## Setup (About 30–60 Minutes)
1. Create a new GitHub repo and push the whole unzipped kit folder as the repo root.
2. Move `.github/` to the repo root (GitHub only runs workflows from `/.github/workflows/`).
3. Copy `automation/trend-radar/config.example.yaml` to `automation/trend-radar/config.yaml` and fill in your niche feeds and keywords. Commit it.
4. Copy `.env.example` to `.env` at the repo root for local runs (never commit `.env`).
5. Verify locally:
   ```bash
   pip install -r automation/requirements.txt
   python automation/trend-radar/collector.py
   python automation/trend-radar/classifier.py
   python automation/site-audit.py https://yourdomain.com /pricing /about
   ```
   You should see `digests/YYYY-MM-DD-draft.md` and an audit report in your terminal.
6. In GitHub: **Settings → Actions → General → Workflow permissions**, enable "Allow GitHub Actions to create and approve pull requests."
7. Optional: add repository **variables** `AX_AUDIT_URL` (your homepage) and `AX_AUDIT_PATHS` (e.g. `/pricing,/about`) under **Settings → Secrets and variables → Actions → Variables** to include the site audit in every weekly PR.
8. Run the workflow once manually (**Actions → Weekly Trend Digest → Run workflow**) and review the PR it opens.

## The Rules This Kit Follows
- **Deterministic plumbing.** Fetching, deduplicating, scoring, and auditing are plain code. Same input, same output. No model decides what you see.
- **AI is optional and downstream.** Paste the approved digest into your AI tool with `04-content/idea-to-draft-skill.md` if you want drafts.
- **Nothing publishes itself.** The workflows can only open a PR or an issue. A human reads it and decides what happens next.
