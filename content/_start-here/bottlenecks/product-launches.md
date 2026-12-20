## Your first week: Product Launches

Goal: your next launch reads like a clear story about a real problem, not a changelog with exclamation points.

{{#if business:infra}}
**Before you start (10 min):** read `08-ai-infra/example/README.md` and the four short files beside it. It's one launch, from messy changelog to finished post.

**Day 1 — Pin down the evidence (30 min).** Fill in `08-ai-infra/benchmark-card-template.md` for every number you want to publish, and `04-launch-kit/launch-narrative-worksheet.md` for the story.

**Day 2 — Check the claims (20 min).** Run `08-ai-infra/benchmark-claim-skill.md`. Only claims that come back supported, or with their conditions added, move on.

**Day 3 — Write it (30 min).** Run `08-ai-infra/technical-launch-skill.md` for the post, social copy and changelog entry. If non-engineers will read about it too, use `04-launch-kit/announcement-rewrite-skill.md` for the customer email.

**Day 4 — Test the first run (45 min).** Run `08-ai-infra/quickstart-review-skill.md`, fix what it finds, then time one person who didn't build it on a clean machine.

**Day 5 — Ship it all together.** Run `07-guardrails/approval-checklist.md`, then publish the post, docs, changelog and benchmark card at the same time. Finish with section 5 of `02-get-found/startup-aeo-ax-playbook.md`.
{{/if}}

{{#if business:lab}}
**Before you start (10 min):** read `08-research-lab/example/README.md` and the four short files beside it. It's one paper, from abstract to public post.

**Day 1 — Build the claims ledger (45 min).** Sit with an author and run `08-research-lab/claims-ledger-skill.md` on the paper. Agree on the one limit that must travel with the headline.

**Day 2 — Draft from the ledger (30 min).** For a paper, run `08-research-lab/paper-explainer-skill.md`. For a model, dataset or tool, run `08-research-lab/model-release-skill.md`.

**Day 3 — Report the evaluations properly (45 min).** Fill in `08-research-lab/eval-reporting-template.md` for every result in the post.

**Day 4 — Two reviews (30 min each).** An author checks accuracy. Someone outside the project says back what they think you found. If they overstate it, the post does too.

**Day 5 — Final checks, then publish.** Run `08-research-lab/release-readiness-checklist.md`. Publish the paper, post, code and artifacts together where you can, then give the paper its own page with `02-get-found/lab-discoverability-checklist.md`.
{{/if}}

{{#if business:startup}}
**Day 1 — Fill the worksheet (20 min).** Pick your next feature, release, or offer. Complete `04-launch-kit/launch-narrative-worksheet.md`. If you can't fill in "Before vs. After," the launch isn't ready to announce.

**Day 2 — Dump the raw notes (10 min).** Paste the changelog, spec, or Slack thread into your AI tool with `04-launch-kit/announcement-rewrite-skill.md`. You'll get a social post, a customer email, and a site blurb.

**Day 3 — Proof pass (20 min).** Add one real proof point: a screenshot, a 15-second demo, or a customer quote from `05-customers/customer-proof-log.csv`. Run every draft past `07-guardrails/approval-checklist.md`.

**Day 4 — Make the long tail (15 min).** Run the approved email through `03-content-engine/repurpose-skill.md` for follow-up posts in the two weeks after launch.

**Day 5 — Ship, update the machine-readable layer, and log.** Publish, then run section 5 of `02-get-found/startup-aeo-ax-playbook.md`: dated changelog entry, docs page, pricing/JSON-LD if plans changed, and a launch FAQ linked from `llms.txt`. AI tools answer "does [you] do X?" from these pages. Log reactions and replies in the proof log; they're your next launch's opening line.
{{/if}}

{{#if business:local|creator}}
**Day 1 — Define the shift (20 min).** Write three lines: what changed, who feels it first, and what they can do now that they couldn't before. If you can't, the launch isn't ready.

**Day 2 — Draft from your notes (15 min).** Paste your notes into your AI tool with `03-content-engine/idea-to-draft-skill.md`. Lead with the customer's problem, never "We're excited to announce."

**Day 3 — Proof pass (20 min).** Add one real proof point: a before/after photo, a customer quote from `05-customers/customer-proof-log.csv`, or a clear price. Run it past `07-guardrails/approval-checklist.md`.

**Day 4 — Repurpose (15 min).** Run the approved draft through `03-content-engine/repurpose-skill.md` for a post, a newsletter note, and a direct message to warm customers.

**Day 5 — Launch, make it findable, and log.** Send the newsletter with `05-customers/newsletter-proof-template.md`. Give the launch its own page with a short FAQ ("what is it, who is it for, what does it cost") drafted with `02-get-found/aeo-answer-skill.md`, and link it from your `llms.txt`. Log every reply.
{{/if}}

{{#if business:infra&setup:builder}}
**Builder bonus: weekly Hugging Face audit.** Run `python 08-ai-infra/hf-audit.py your-org --domain yourdomain.com`, then give the report to `08-ai-infra/hugging-face-audit-skill.md`. To run it every Monday, set the `HF_ORG` repository variable. Setup notes are at the top of `builder-kit/.github/workflows/weekly-hf-audit.yml`.
{{/if}}

{{#if business:lab&setup:builder}}
**Builder bonus: daily research scout.** It searches arXiv, OpenAlex, Hugging Face and Hacker News every morning for new work, conversations and possible gaps near your research, and opens an issue when it finds something. Follow `08-research-lab/research-scout/README.md` (about 20 minutes).
{{/if}}

{{#if business:lab}}
**Every day after (5 min):** fill in `08-research-lab/research-agenda-template.md` once, then use `08-research-lab/research-scout-skill.md` to pick at most five things worth acting on. It drafts replies; a person sends them.
{{/if}}
