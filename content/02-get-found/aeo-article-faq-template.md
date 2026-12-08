# AI-Ready Article & FAQ Template (AEO)

Use this structure for pages and posts so human readers get an immediate answer and search/AI engines can extract accurate facts without guessing.

## Frontmatter / Metadata Checklist
- Clear title matching a real question or topic
- Meta description (140–160 chars) stating the concrete takeaway
- `lastUpdated` date so freshness is visible

## Structure
1. **Direct Answer First (40–70 words):** Answer the core question plainly in the opening paragraph. State who it applies to, typical cost/timeframe/tradeoffs if relevant, and the main caveat.
2. **Practical Breakdown (Subheadings + Bullets):** Cover the real steps, options, or decision criteria with concrete specifics rather than fluff.
3. **Common Mistakes / Tradeoffs:** Name what goes wrong when people rush, pick the wrong option, or skip preparation.
4. **FAQ (3–5 Real Questions):** Short, direct Q&As matching exact phrasing customers ask.
5. **Clear Next Step:** Link to the relevant service, product, or booking/contact path.

## Machine-Readable Layer (AX)
- Add `FAQPage` JSON-LD for the FAQ section. The answer text must match what's visible on the page. `aeo-answer-skill.md` drafts it for you.
- Keep key facts (price, duration, location, eligibility) in plain text, not only in images or embedded PDFs.
- Link the page from `llms.txt` once it's published.
- Log the question in `ai-visibility-tracker.csv` and re-check it next month.