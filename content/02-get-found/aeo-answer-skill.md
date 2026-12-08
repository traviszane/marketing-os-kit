# Skill: AEO Answer Builder

## Purpose
Turn one real customer question plus verified facts into a page section that answer engines can quote accurately and humans actually want to read.

## Inputs Required
1. The exact question, in the customer's words (from an email, DM, sales call, review, or search console query).
2. The facts that answer it: prices, timeframes, steps, conditions, exceptions. Paste them; do not let the AI guess.
3. `positioning-worksheet.md` and `voice-guide.md` from `01-brand-foundation/`.

If facts are missing, ask for them. Do not fill gaps with plausible-sounding numbers.

## Output
1. **H2 that matches the question** as customers phrase it.
2. **Direct answer (40–70 words).** First sentence answers the question outright. Include who it applies to, the typical cost/time/range if relevant, and the main caveat. No warm-up.
3. **Details (bullets or short steps).** Concrete specifics only. Each bullet should survive being quoted on its own.
4. **3 related FAQs**, each answered in 1–3 sentences, using the customer's wording for the questions.
5. **FAQPage JSON-LD** for the FAQs, in a fenced `json` block, with the answer text matching the visible text exactly.
6. **Fact list for verification:** every number, name, date, and claim in the draft, each marked `[VERIFIED: source]` or `[CONFIRM FACT]`.

## Rules
- Apply `01-brand-foundation/voice-skill.md`. Answer engines quote plain, specific sentences; so do humans.
- Name the business, product, or person and the place/category at least once in the direct answer, so a quoted snippet still makes sense out of context.
- Never claim "best," "#1," or "leading" unless the source of that claim is provided.
- Never invent reviews, statistics, client names, or credentials.
- End with: `Draft ready for review—not published.`
