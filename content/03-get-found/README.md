# 02 — Get Found: AEO + AX

Two jobs, one folder.

**AEO (Answer Engine Optimization):** when someone asks Google AI Overviews, ChatGPT, Perplexity, Claude, or Gemini a question you should own, the answer mentions you, accurately, and ideally links to you.

**AX (Agent Experience):** when an AI agent visits your site on someone's behalf to compare options, check a price, book, sign up, or read your docs, it can understand the page and finish the task without getting stuck.

Classic SEO still matters underneath both. Answer engines mostly cite pages that are already crawlable, fast, and clearly written. Nothing in here replaces that; it builds on it.

## What's in this folder
Every kit gets the core:

| File | Use it for |
| --- | --- |
| `ax-readiness-checklist.md` | One-time audit (about 60 min): can machines read your facts and finish your key action? |
| `aeo-answer-skill.md` | AI skill: turn a real customer question + your facts into a direct-answer section, FAQ, and FAQPage JSON-LD. |
| `aeo-article-faq-template.md` | The page structure answer engines extract from most reliably. |
| `llms.txt.example` | A plain-Markdown map of your site for AI tools. Cheap to add; no guarantees. |
| `ai-visibility-tracker.csv` | Monthly 15-minute check: ask the engines your questions, log what they say. |

Your kit also includes extras for your business type (schema template, checklists, page templates). Builder Kit users also get a Python site audit that checks the machine-readable basics automatically.

## Using the schema template
Your kit includes a `schema-*.json` file for your business type. Replace every `[bracket]`, delete fields you can't fill truthfully, then paste it into your page inside:

```html
<script type="application/ld+json">
  ...the JSON...
</script>
```

Most site builders (Webflow, Squarespace, Wix, WordPress, Shopify) have a "custom code" or "header code" field per page. Validate with Google's Rich Results Test or validator.schema.org before publishing.

## The monthly routine (20 minutes)
1. Ask 3 engines the same 5 customer questions. Log results in `ai-visibility-tracker.csv`.
2. Pick the single worst answer (missing, wrong, or a competitor cited instead).
3. Fix the page that should have been the source: direct answer first, facts in text, structured data, a date.
4. Re-check next month. Answer engines update unevenly; judge trends over 2–3 months, not days.

## Honest caveats
- No one controls what an AI engine says. You control whether your facts are clear, consistent, crawlable, and corroborated elsewhere.
- Structured data helps machines understand a page. It does not guarantee rich results or citations.
- `llms.txt` is a proposed convention, not a standard every engine reads. It costs 15 minutes, so it's worth doing anyway.
