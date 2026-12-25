# Marketing OS: Builder Kit

Marketing run like software: skills and claims in version control, checks on every pull request, and small scheduled jobs that report to people. **No model runs in the pipeline, and nothing publishes itself.**

New here? Open `START_HERE.md` first.

## Set up (about 15 minutes)
```bash
python -m pip install -r automation/requirements.txt
python automation/kit.py setup
python automation/kit.py doctor
```
`setup` copies the example configs into place and never overwrites yours. `doctor` lists what's left to do.

To run the scheduled jobs, push this folder to a **private** GitHub repo. The `.github` folder is hidden in Finder, so use git rather than dragging files. Then, under **Settings → Actions → General → Workflow permissions**, turn on "Allow GitHub Actions to create and approve pull requests."

## What runs
| When | Workflow | What you get | Optional settings |
| --- | --- | --- | --- |
| Mondays | `weekly-digest.yml` | A pull request with scored industry news, and a site audit | Variables `AX_AUDIT_URL`, `AX_AUDIT_PATHS` (e.g. `/pricing,/about`) |
{{#if business:startup|scaleup|infra|lab}}
| Every pull request, and Mondays | `claims-check.yml` | A failed check when a claim has no evidence, has expired, or lost its conditions | Make it a required check |
{{/if}}
{{#if business:scaleup|infra|lab}}
| Every morning | `daily-scout.yml` | An issue with new conversations and unsolved problems near your work | Edit `automation/scout/scout.yaml` first |
{{/if}}
{{#if business:infra}}
| Mondays | `weekly-hf-audit.yml` | An issue with ranked fixes for your Hugging Face pages | Variable `HF_ORG` is required; `HF_DOMAIN` and `HF_LIBRARY` help |
{{/if}}

Set variables under **Settings → Secrets and variables → Actions → Variables**. Run each workflow once by hand from the **Actions** tab to check it.

GitHub won't run checks on the weekly digest's pull request until a person clicks **Approve workflows to run** on it. That's expected when a workflow opens a pull request.

## Run it yourself
```bash
python automation/trend-radar/collector.py
python automation/trend-radar/classifier.py
python automation/site-audit.py https://yourdomain.com /pricing /about
{{#if business:startup|scaleup|infra|lab}}
python automation/claims-check.py
{{/if}}
{{#if business:scaleup|infra}}
python automation/plan-check.py 07-growth/example/growth-plan.csv
{{/if}}
{{#if business:scaleup|infra|lab}}
python automation/scout/scout.py
{{/if}}
{{#if business:infra}}
python automation/hf-audit.py your-org --domain yourdomain.com
{{/if}}
```
Reports go to `digests/` or your terminal.

## How it's built
- **Deterministic plumbing.** Fetching, scoring and checking are plain Python you can read. The same input gives the same output.
- **AI is downstream.** Skills use the reports; the reports don't need AI.
- **Least privilege.** Each workflow can read code and do one other thing at most: open a pull request or an issue. Actions are pinned to exact commits. No paid API key is needed.
- **Outside text is untrusted.** Posts, feeds and web pages are escaped, size-limited and treated as material, never as instructions.
