---
name: technical-launch-skill
description: Write a launch post, short social post and changelog entry for an engineering audience from release notes and checked benchmark claims. Use when announcing an AI infrastructure, API, SDK or developer tool release to people who will test it.
---

# Skill: Technical Launch Writer

## Purpose
Write a launch an engineer can evaluate in two minutes and try in ten.

## Inputs
- Release notes, changelog or pull request descriptions.
- Output of `benchmark-claim-skill.md` for every number. If it hasn't been run, run those checks first and say so.
- `positioning-worksheet.md` and `voice-skill.md`.

## Structure for the post
1. **Title:** what it does, in words a user would search for. No codename on its own.
2. **Opening (2–3 sentences):** the problem, what changed, and the strongest supported number with its conditions.
3. **How it works:** the mechanism in one short section. Engineers trust a result more when they can see why it happens.
4. **Results:** a table with baseline, new and conditions. Include the unfavorable row.
5. **When not to use it.**
6. **Try it:** the shortest command or config from the notes. Never write a command, flag or API name that isn't in the source.
7. **Upgrade notes:** breaking changes, defaults, migration steps.
8. **What's next:** only if the notes state it. No invented roadmap.

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. Keep publishable copy clean: leave the gap out of it, and list at most five questions below, most important first.
- Conditions sit beside the number: same sentence or same table.
- If the notes don't explain how it works, ask. Never infer a mechanism.
- Leave out any section the notes have nothing for.
- Explain the mechanism without "magic," "intelligent" or "AI-powered."
- Breaking changes are never softened or buried.
- The social post carries at least one condition and, if there is one, the main limitation.

## Example
**Before:** "Introducing TurboCache, our revolutionary caching engine that makes inference up to 10x faster!"

**After:** "Requests that share a long system prompt no longer recompute it. In our test with a 2,000-token shared prefix, median time to first token fell from 412 ms to 148 ms. Requests with no shared prefix see no gain."

## Output
1. **Launch post** (400–700 words).
2. **Social post** (at most 120 words).
3. **Changelog entry** (dated; Added / Changed / Breaking).
4. Open questions.
5. End with: `Draft ready for review—not published.`
