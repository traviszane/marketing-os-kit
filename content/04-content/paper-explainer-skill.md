---
name: paper-explainer-skill
description: Turn a research paper into an accurate public explainer, a short thread and a plain-language summary. Use when a lab wants people outside the subfield to understand a paper without the claims getting inflated.
---

# Skill: Paper Explainer

## Purpose
Explain the work so a smart outsider understands it and an author would sign it.

## Inputs
- The paper.
- Output of `claims-ledger-skill.md`. If it hasn't been run, do that first.
- `voice-skill.md`. Accuracy wins wherever the two conflict.

## Structure for the explainer
1. **The question.** What didn't we know, and why does it matter? Start here, not with the method's name.
2. **The short answer.** The main result with its two original numbers, its scope and its main limit, within the first 100 words.
3. **What they did.** The method through one concrete example, followed all the way through.
4. **What they found.** Two or three results, each with uncertainty. Include a result that was null or went the wrong way, if there is one.
5. **What this doesn't show.** Real limits from the paper, in specific terms.
6. **What would change our minds, or what's next.** Only if the paper says.
7. **Read and use it.** Links to paper, code and data, as supplied.

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. Keep publishable copy clean: leave the gap out of it, and list at most five questions below, most important first.
- Define each technical term in the sentence where it first appears, or don't use it.
- An analogy must say where it breaks down. If you can't say, don't use it.
- "We" means the authors. Never write a quote for a named person.
- Prior work gets credit. Don't imply the field began with this paper.
- The limits go in the thread too, before the link.

## Example
**Before:** "Our breakthrough method eliminates hallucinated citations without sacrificing accuracy."

**After:** "On 1,000 English questions, the share of answers with an unsupported citation fell from 18.4% to 11.2%. We didn't detect a change in accuracy, though our test could have missed a drop of a few points."

## Output
1. **Explainer** (600–900 words; shorter if the source is short).
2. **Thread** (5–7 posts; the first must be accurate on its own).
3. **Plain-language summary** (at most 80 words, no jargon).
4. **For author review:** each sentence you're least sure of, and why.
5. End with: `Draft ready for review—not published.`
