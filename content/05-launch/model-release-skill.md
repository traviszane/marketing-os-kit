---
name: model-release-skill
description: Draft the public announcement and model card for releasing a model, dataset or research tool, covering intended use, evaluation, limits, safety and license. Use when a lab is preparing weights, an API, a dataset or a demo for outside users.
---

# Skill: Model and Artifact Release

## Purpose
Tell people what the release is, what it's good for, where it fails, and what they're allowed to do with it.

## Inputs
- Internal release notes, evaluation results and license.
- Safety evaluations, including what wasn't evaluated.
- Output of `claims-ledger-skill.md` for every result. Use `eval-reporting-template.md` for the tables.

## Announcement
1. **What it is:** type, size, modality, and what's actually available (weights, code, data, API or demo). Name what isn't being released.
2. **What it's for:** one or two intended uses the evaluations support.
3. **How it did:** a small table with baselines and conditions, including a weak result.
4. **Where it fails:** specific failures seen in testing, not "may make mistakes."
5. **Safety:** what was tested, what was found, what was changed, what remains unknown.
6. **How to get it:** link, license in one plain sentence, hardware needs.
7. **How to report a problem.**

## Model card sections
Model details · Intended use · Out-of-scope use · Training data · Evaluation · Limitations · Safety · License · Contact · Version history

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. In the announcement, leave gaps out. In the model card, mark an unknown field once, in that field. List at most five blockers, most important first.
- "Open source," "open weights" and "available" mean different things. Use the one the license and artifacts support, and state any use restriction next to it.
- Never write that a model "is safe." Say what was tested and what was found.
- An evaluation that wasn't run is listed as not run. Silence reads as a pass.
- Don't infer training data, parameter counts, compute or safety results. Write `[CONFIRM FACT]`.
- Don't publish details that would help someone misuse a discovered weakness. Flag them for the safety owner.
- Compare with the current version of other models, under the same conditions, or don't compare.

## Example
**Before:** "Fully open source and rigorously tested for safety."

**After:** "The weights are available for research use only; the training data is not being released. We tested refusals in English. We haven't tested other languages."

## Output
1. **Announcement** (300–600 words).
2. **Model card** with every section above; unknowns marked, never omitted.
3. **Release blockers:** missing facts that should stop publication, separated from those that can wait.
4. End with: `Draft ready for review—not published.`
