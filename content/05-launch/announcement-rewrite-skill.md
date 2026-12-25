---
name: announcement-rewrite-skill
description: Turn a feature dump, changelog or internal doc into a launch post, customer email and site blurb built on a concrete problem and real proof. Use when the user is announcing a release, feature or product change.
---

# Skill: Startup Launch Rewrite

## Purpose
Turn raw release notes into a launch story the reader can check.

## Inputs
- The raw notes, changelog or spec.
- The completed `launch-narrative-worksheet.md`, if there is one.
- Who is reading: buyers, end users or engineers. Ask if it isn't clear; it changes how specs are written.

## The 4-part spine
1. **The concrete problem.** What is slow, broken or annoying today, in plain English.
2. **What changed.** One sentence on what you built.
3. **Why it matters now.** What the reader can do, save or stop doing.
4. **Proof and next step.** A demo, screenshot, quote, measurement or link to try it.

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. Keep publishable copy clean: leave the gap out of it, and list at most five questions below, most important first.
- Start with the problem or the sharpest capability. Never "We are excited/thrilled/proud to announce."
- **Keep the number, then say what it means.** Never trade a spec for a metaphor.
- A measurement keeps its conditions: what was measured, on what, compared with what. If they're missing entirely, ask before using the number.
- Say who this is not for, or what it doesn't do yet, when the notes say so.
- Include breaking changes and required actions in the email, not only in the changelog.
- Keep the social hook under 220 characters.

## Example
**Raw note:** "Cold starts now sub-50ms (p95, 256 MB functions, us-east)"

**Wrong:** "Loads before you finish blinking." The number is gone and nobody can check it.

**Right, for engineers:** "p95 cold start is now under 50 ms for 256 MB functions in us-east."

**Right, for buyers:** "Pages that sat idle overnight now start in under 50 ms for 95% of requests (256 MB functions, us-east), so the first visitor of the day no longer waits."

## Output
1. **Social post** (120–180 words).
2. **Customer email** (plain text, about 150 words, one CTA).
3. **Changelog or site blurb** (3 sentences at most).
4. Open questions.
5. End with: `Draft ready for review—not published.`
