## Your first week: Getting Found (SEO / AEO / AX)

Goal: when someone asks Google, ChatGPT, Perplexity, Claude, or Gemini a question you should own, the answer mentions you accurately (**AEO**, Answer Engine Optimization). And when an AI agent visits your site for them, it can find the facts and finish the task (**AX**, Agent Experience). Everything for both lives in `03-get-found/`; skim `03-get-found/README.md` first.

**Day 1 — Find the questions (20 min).** Write down the 5 questions real people ask before they choose you, cite you or buy from you. Use their exact words. Add them to `03-get-found/ai-visibility-tracker.csv`.

**Day 2 — Ask the robots (15 min).** Ask ChatGPT, Perplexity, and Google each question. Log who shows up, what's wrong or missing about you, and which page got cited instead.

{{#if business:local}}
**Day 3 — Fix your listings (30 min).** Work through `03-get-found/gbp-ai-search-checklist.md`, including the agent-ready section. Accurate name, category, hours, services, and a direct booking link beat any content trick. Add `03-get-found/schema-local-business.json` to your homepage.

**Day 4 — Write one answer page (45 min).** Pick the question you lose most often. Draft it with `03-get-found/aeo-answer-skill.md` using `03-get-found/aeo-article-faq-template.md` as the structure. Direct answer first, prices in text.

**Day 5 — Ask for two reviews.** Use `03-get-found/review-request-scripts.md` with two recent happy customers. Reviews that name the specific service are how AI engines learn what you're good at.
{{/if}}

{{#if business:startup|infra}}
**Day 3 — Make buying agent-ready (40 min).** Work through sections 2–3 of `03-get-found/startup-aeo-ax-playbook.md`: pricing in plain text, stable URLs for pricing/docs/security/changelog, docs readable without login. Add `03-get-found/schema-software-application.json` to your product page.

**Day 4 — Write your comparison page (60 min).** Pick the competitor buyers mention most. Draft "[You] vs [Them]" with `03-get-found/comparison-page-template.md` and `03-get-found/aeo-answer-skill.md`. Fair beats flattering; engines and buyers both discount one-sided pages.

**Day 5 — Publish `llms.txt` and get corroborated (30 min).** Fill in `03-get-found/llms.txt.example` with links to product, pricing, docs, and changelog. Then refresh your review-site and marketplace profiles (section 4 of the playbook).
{{/if}}

{{#if business:infra}}
**For technical buyers:** add the cost, quota and lock-in sections from `03-get-found/technical-comparison-template.md` to that comparison page, and check every number with `02-proof/benchmark-claim-skill.md` before it goes up. Then run `05-launch/quickstart-review-skill.md` on your getting-started page, because coding assistants read it too.
{{/if}}

{{#if business:lab}}
**Day 3 — Give your best paper a home (45 min).** Work through section 1 of `03-get-found/lab-discoverability-checklist.md`: one page with the result, the numbers, the main limit, and links to paper, code and data. Add `03-get-found/schema-research-article.json`.

**Day 4 — Make the claim quotable and accurate (45 min).** Run `02-proof/claims-ledger-skill.md` on that page. Put the main limit in the same sentence as the main result, so a quoted snippet can't lose it.

**Day 5 — Publish `llms.txt` (15 min).** Fill in `03-get-found/llms.txt.example` with links to your research index, model cards and lab facts page.
{{/if}}

{{#if business:creator}}
**Day 3 — Become one clear entity (30 min).** Work through section 1 of `03-get-found/creator-entity-checklist.md`: same name, photo, and one-line bio everywhere, all pointing to one About page. Add `03-get-found/schema-person.json` to that page.

**Day 4 — Publish one citable page (45 min).** Pick your most-asked audience question or your signature idea. Draft it with `03-get-found/aeo-answer-skill.md`. Give it a definition-style first paragraph engines can quote, plus a transcript if it started as video or audio.

**Day 5 — Publish `llms.txt` (15 min).** Fill in `03-get-found/llms.txt.example` with links to your About page, best evergreen pieces, and offers.
{{/if}}

{{#if business:infra}}
**Next (60 min):** many developers will find you through a model, not a search. Work through sections 1 and 2 of `03-get-found/hugging-face-playbook.md`.
{{/if}}

{{#if business:infra&setup:builder}}
**Builder bonus: weekly Hugging Face audit.** Run `python automation/hf-audit.py your-org --domain yourdomain.com`, then give the report to `03-get-found/hugging-face-audit-skill.md`. To run it every Monday, set the `HF_ORG` repository variable. Setup notes are at the top of `.github/workflows/weekly-hf-audit.yml`.
{{/if}}

{{#if business:lab&setup:builder}}
**Builder bonus: daily research scout.** It searches arXiv, OpenAlex, Hugging Face and Hacker News every morning for new work, conversations and possible gaps near your research, and opens an issue when it finds something. Follow `automation/scout/README.md` (about 20 minutes).
{{/if}}

{{#if business:lab}}
**Every day after (5 min):** fill in `06-signals/research-agenda-template.md` once, then use `06-signals/research-scout-skill.md` to pick at most five things worth acting on. It drafts replies; a person sends them.
{{/if}}

{{#if setup:builder}}
**Builder bonus:** run `python automation/site-audit.py https://yourdomain.com /pricing /about` and fix every FAIL. Set the `AX_AUDIT_URL` repository variable so the weekly PR re-checks it (`README.md`).
{{/if}}

{{#if !setup:builder}}
**Day 6 (optional) — AX spot check (20 min).** Work through `03-get-found/ax-readiness-checklist.md`, section 3: ask an AI tool with browsing to find your price and complete your main action. Fix wherever it gets stuck.
{{/if}}

**Every month after:** re-ask the Day 1 questions, log results in the tracker, and fix the single worst answer.
