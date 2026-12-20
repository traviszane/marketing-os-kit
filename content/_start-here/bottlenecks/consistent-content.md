## Your first week: Consistent Content

Goal: one 20-minute weekly habit that produces five pieces of content, all of which you approve before they go anywhere.

**Day 1 — Record one voice note (5 min).** Answer the question people ask you most. Talk like you would to one of them. Transcribe it (your phone or AI tool can do this).

**Day 2 — Repurpose it (15 min).** Paste the transcript into your AI tool with `03-content-engine/repurpose-skill.md`. You'll get an FAQ answer, a story post, a carousel outline, a newsletter note, and a follow-up message.

**Day 3 — Edit, don't rewrite (15 min).** Run each piece past `07-guardrails/approval-checklist.md`. Cut anything that sounds like a press release. Fill every `[CONFIRM FACT]`.

**Day 3½ — Make one piece findable (10 min).** The "Direct Answer" output is built for AI search. Publish it on your FAQ or a dedicated page with `02-get-found/aeo-answer-skill.md`, which also gives you the FAQPage JSON-LD.

**Day 4 — Schedule it.** Log all five in `03-content-engine/content-calendar.csv` with a publish date. Spread them over two weeks; you now have a buffer.

**Day 5 — Send the newsletter note.** Use `05-customers/newsletter-proof-template.md`. Short and real beats long and polished.

{{#if business:infra}}
**Where your best raw material is:** support threads, postmortems, pull request discussions and benchmark surprises. Record the engineer who solved it, and run any number through `08-ai-infra/benchmark-claim-skill.md` before it ships.
{{/if}}

{{#if business:lab}}
**Where your best raw material is:** reading groups, negative results, and the question everyone asks after a talk. Record the researcher, and check each claim with `08-research-lab/claims-ledger-skill.md` before it ships.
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

{{#if 06-trend-radar}}
**Builder bonus:** once the Trend Radar runs weekly (`builder-kit/README.md`), its draft digest becomes your Monday idea list.
{{/if}}

**Every week after:** one voice note in, five pieces out, one approval pass. That's the whole system.
