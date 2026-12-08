# Startup AEO + AX Playbook

For software and tech products, the questions that decide pipeline now get asked in AI tools first: *"best [category] for [use case]," "[you] vs [competitor]," "does [you] integrate with [tool]," "how much does [you] cost."* And more of your evaluators are agents: coding assistants reading your docs, research agents comparing pricing pages, procurement bots checking security pages.

Work through this in order. Sections 1–3 are the highest leverage.

## 1. Own the questions buyers actually ask (AEO)
- [ ] List 10 real buyer questions from sales calls, support tickets, Reddit/HN threads, and Search Console. Log them in `ai-visibility-tracker.csv`.
- [ ] Ask ChatGPT, Perplexity, Claude, and Google each question. Note who gets cited. Those cited pages are your format benchmark.
- [ ] Publish one page per high-intent question, using `aeo-answer-skill.md`. Priorities: "what is [category]," "[you] vs [top competitor]," "[you] alternatives" (yes, write your own), "[you] pricing," "[you] + [top integration]."
- [ ] Build comparison pages with `comparison-page-template.md`. Be fair. Engines and buyers both discount one-sided pages, and a competitor will notice.

## 2. Make your docs agent-ready (AX)
Developers increasingly evaluate you through an AI assistant reading your docs.
- [ ] Docs are public, crawlable, and render without JavaScript. No login wall on getting-started or API reference.
- [ ] Every docs page has a clear H1, a one-paragraph summary, and copy-pasteable code blocks with the language labeled.
- [ ] Offer a Markdown version of each docs page (e.g. append `.md` to the URL) and link the set from `llms.txt`. Many docs platforms can generate an `llms-full.txt` too.
- [ ] Publish your API spec (OpenAPI or equivalent) at a stable URL.
- [ ] If your product has an API, consider an MCP server so AI assistants can use your product directly. Document it like any other integration.
- [ ] Error messages and status codes are documented in text that an assistant can quote back to a user.

## 3. Make buying agent-ready (AX)
- [ ] Pricing page in plain HTML text: plan names, prices, limits, billing period, what's included. No "contact us" for every tier if you can avoid it. Agents skip vendors whose pricing they can't read.
- [ ] Stable URLs for `/pricing`, `/security` (or trust center), `/changelog`, `/status`, `/integrations`, `/docs`.
- [ ] Security/compliance facts (SOC 2 status, data residency, SSO, DPA) on a public page in plain sentences. Never claim a certification you don't hold.
- [ ] Signup or demo request works without a pop-up blocking it, with labeled form fields.
- [ ] `SoftwareApplication` JSON-LD on your homepage or product page (`schema-software-application.json`).
- [ ] `llms.txt` at your root linking product overview, pricing, docs, changelog, and security (`llms.txt.example`).

## 4. Get corroborated where engines look
AI answers lean heavily on third-party sources for software recommendations.
- [ ] Accurate, current profiles on the review sites and marketplaces your buyers use (e.g. G2, Capterra, Product Hunt, GitHub, your platform's app marketplace).
- [ ] Ask happy customers for reviews that name the use case and outcome, not just a star rating.
- [ ] Show up honestly in community threads (Reddit, HN, Discord, Stack Overflow) where your category is discussed. Disclose who you are. Answer the question; don't pitch.
- [ ] A dated changelog. Engines and buyers both use it as proof the product is alive.

## 5. Every launch, update the machine-readable layer
Pair this with `04-launch-kit/`:
- [ ] Changelog entry with the date.
- [ ] Docs page for the new feature, linked from `llms.txt`.
- [ ] Pricing page and JSON-LD updated if plans changed.
- [ ] A short FAQ on the launch page answering "what is it, who is it for, what does it cost."
