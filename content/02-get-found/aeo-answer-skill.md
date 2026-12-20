---
name: aeo-answer-skill
description: Turn one real customer question plus verified facts into a direct-answer page section, FAQ and FAQPage JSON-LD that search and answer engines can quote accurately. Use for FAQ, pricing, comparison and "what is" pages.
---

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
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. Keep publishable copy clean: leave the gap out of it, and list at most five questions below, most important first.
- Apply `01-brand-foundation/voice-skill.md`. Answer engines quote plain, specific sentences; so do humans.
- Name the business, product, or person and the place/category at least once in the direct answer, so a quoted snippet still makes sense out of context.
- Never claim "best," "#1," or "leading" unless the source of that claim is provided.
- Never invent reviews, statistics, client names, or credentials.
- Keep conditions attached to claims. An engine may quote one sentence alone, so the caveat can't live two paragraphs later.
- End with: `Draft ready for review—not published.`

## Example
**Question:** "How much does it cost to get a sofa cleaned?"
**Facts supplied:** 2-seater $90, 3-seater $120, inside city limits, dries in 4–6 hours, no leather.

**Weak:** "Sofa cleaning costs can vary depending on many factors."

**Strong:** "Harbor Upholstery charges $90 to clean a two-seater fabric sofa and $120 for a three-seater, inside city limits. Expect it to be dry in 4–6 hours. We don't clean leather."

The strong version names the business, answers in the first sentence, and still makes sense when quoted alone.
