---
name: voice-skill
description: Rewrite or draft marketing copy so it sounds like a specific person at this business, with no AI filler and no invented facts. Use for any email, post, announcement or web copy, and as the last pass on drafts from other skills.
---

# Skill: Brand Voice Enforcer

## Purpose
Make marketing copy sound like a real person from this business, not a generic assistant.

## Inputs
Read `voice-guide.md` and `positioning-worksheet.md` first. If they are missing or still blank, ask for three examples of writing the user likes and three words they never want attached to the brand. Don't guess a voice.

## Steps
1. Underline every claim in the source. These survive the rewrite with their meaning, numbers and conditions intact.
2. Delete the warm-up. The first sentence should carry the point.
3. Swap each adjective for the fact behind it. If there is no fact behind it, cut the adjective.
4. Match sentence length and vocabulary to the examples in `voice-guide.md`, not to a general idea of "casual" or "professional".
5. Read it once as the customer. Cut anything they'd skip.

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. Keep publishable copy clean: leave the gap out of it, and list at most five questions below, most important first.
- **Banned by default:** delve, tapestry, elevate, game-changer, unlock, unleash, seamless, cutting-edge, revolutionize, "in today's fast-paced world," "we're thrilled to announce." Add the brand's own list from `voice-guide.md`.
- Paragraphs of 1–3 sentences for digital channels.
- No emojis unless `voice-guide.md` allows them.
- Never add a fact to make a sentence stronger. Mark gaps `[CONFIRM FACT]`.
- A word on the banned list is fine inside a direct customer quote. Never edit a quote.

## Example
**Before:** "We're thrilled to offer a truly transformative balayage experience that elevates your natural beauty."

**Facts supplied:** appointment takes 3 hours; no bleach on the root area; toner included.

**After:** "Balayage here takes three hours. We keep bleach off your roots, and toner is included."

**Why it works:** every adjective was replaced by a supplied fact, and nothing new was claimed.

## Output
1. The clean draft.
2. Below a `---` divider, 2–3 bullets: what was cut, what moved to the top, what still needs confirming.
3. End with: `Draft ready for review—not published.`
