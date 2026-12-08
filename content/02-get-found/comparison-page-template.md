# Comparison Page Template ("[You] vs [Competitor]" / "[Competitor] Alternatives")

Buyers ask AI tools to compare you. If you don't publish a fair comparison, the engine builds one from someone else's page. Write the page you'd trust if you were the buyer.

## Before you write
- Use the competitor's **current** public pricing and docs. Note the date you checked.
- Identify who should pick **them**. If you can't name a case where they're the better choice, you don't understand the market well enough to publish yet.
- Every claim about a competitor needs a source link. No source, no claim.

## Page structure
1. **H1:** `[You] vs [Competitor]: [the real difference in 5–8 words]`
2. **Direct answer (40–70 words):** Who each product is best for, in one or two sentences. Example: "[You] is built for [audience] who need [job]; [Competitor] fits [other audience] who need [other job]. The biggest differences are [X] and [Y]."
3. **Comparison table** (plain HTML table, not an image):

| | [You] | [Competitor] |
| --- | --- | --- |
| Best for | | |
| Starting price | | |
| Free plan / trial | | |
| Key differentiator | | |
| Integrations that matter | | |
| Setup time | | |
| Last checked | [YYYY-MM-DD] | [YYYY-MM-DD] |

4. **Where [Competitor] is the better choice:** 2–3 honest bullets.
5. **Where [You] is the better choice:** 2–3 specific bullets with proof (customer quote, benchmark you can reproduce, feature link).
6. **Switching:** What migration looks like, how long it takes, what carries over.
7. **FAQ (3–5):** Exact buyer questions. Use `aeo-answer-skill.md` to draft, and add FAQPage JSON-LD.
8. **Next step:** One CTA (trial, demo, docs).

## Rules
- Run every draft past `07-guardrails/approval-checklist.md`. Comparison pages carry legal and reputational risk; have a second person read it.
- Re-check competitor facts quarterly. Stale comparisons get you quoted wrong.
- No trademark tricks, no fake "independent review" framing.
