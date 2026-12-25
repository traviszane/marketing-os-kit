## After the first week
{{#if business:scaleup|infra}}

**This quarter: the growth folder.** Find your stage in `07-growth/stage-guide.md`. Then settle who you sell to with `07-growth/icp-evidence-skill.md`, and fill in `07-growth/growth-plan.csv` before anyone presents a target.
{{/if}}
{{#if business:scaleup|infra&setup:builder}}

Check that plan with `python automation/plan-check.py`. It tests the target against your pipeline, sales cycle and sales capacity.
{{/if}}
{{#if business:startup|scaleup|infra|lab}}

**From your next post on: the claims register.** Put every number you publish in `02-proof/claims-register.csv` once, with its source, conditions, owner and expiry date. Everyone copies from there.
{{/if}}
{{#if business:startup|scaleup|infra|lab&setup:builder}}

Write drafts in `drafts/` and open a pull request. `claims-check.yml` fails it if a number isn't in the register, has expired, or lost its conditions.
{{/if}}
{{#if business:scaleup|infra}}

**Five minutes a day: demand.** Use `06-signals/demand-scout-skill.md` to find people describing the problem you solve, and pick at most five worth acting on.
{{/if}}
{{#if business:lab}}

**Five minutes a day: your field.** Fill in `06-signals/research-agenda-template.md` once. Then use `06-signals/research-scout-skill.md` to pick at most five papers, questions or gaps worth acting on.
{{/if}}
{{#if business:scaleup|infra|lab&setup:builder}}

The daily scout does the searching and opens an issue when it finds something. Set it up with `automation/scout/README.md` (about 20 minutes).
{{/if}}
{{#if business:infra&setup:builder}}

**Weekly: Hugging Face.** Run `python automation/hf-audit.py your-org --domain yourdomain.com` and give the report to `03-get-found/hugging-face-audit-skill.md`. Set the `HF_ORG` repository variable to run it every Monday.
{{/if}}
{{#if business:local|creator}}

**Every week:** one voice note in, a few approved pieces out, using `04-content/repurpose-skill.md`.

**Every month:** ask the AI engines your five questions again and log the answers in `03-get-found/ai-visibility-tracker.csv`.
{{/if}}
