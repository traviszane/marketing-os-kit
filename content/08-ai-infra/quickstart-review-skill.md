---
name: quickstart-review-skill
description: Review a developer quickstart or getting-started page as a first-time user and list what would stop them from reaching a working result. Use before a launch, or when signups don't convert to a first successful API call.
---

# Skill: Quickstart Review

## Purpose
Find what stops a new developer, or their coding agent, between landing on the page and seeing a working result.

## Inputs
- The full text of the quickstart, including code blocks.
- What "it worked" looks like: the exact output or screen.
- The intended reader. If it isn't stated, assume a competent developer who has never seen this product.

## Steps
1. Walk through line by line. At each step ask: do I have everything I need, given only what's above this line?
2. Log each blocker with the exact line that caused it.
3. Check the usual gaps:
   - Prerequisites: language version, OS, GPU and memory, account, credits, approved model access.
   - Where the API key comes from, and where it goes.
   - Variables, files or imports used before they're defined.
   - Placeholders that look like real values.
   - Expected output shown after each command.
   - How long downloads or cold starts take, so waiting doesn't look like failure.
   - Cost: will this bill me, and how do I shut it down?
   - The first likely error, and its fix.
4. Check it for agents: text readable without JavaScript, code blocks labeled by language, steps that don't depend on a screenshot.

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. In the rewrite, use one clear placeholder per missing detail, and list at most five questions below, most important first.
- You are reading, not running. Say "would likely fail," never "fails," unless the user supplied a real run.
- Don't invent the fix for something only the team knows. Write `[CONFIRM FACT]` and the question to ask.
- Rank by how many people get stuck, not by how easy it is to fix.

## Output
1. **Verdict:** can a new user finish with only this page? Yes, no or unclear, and the first place they'd stop.
2. **Blockers table:** Line · What happens to the reader · Suggested fix.
3. **Rewritten quickstart** using only supplied facts.
4. **A test to run:** one person who didn't build it, a clean machine, a timer and no help. Record minutes to first working result.
5. End with: `Draft ready for review—not published.`
