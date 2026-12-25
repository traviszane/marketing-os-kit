---
name: claims-ledger-skill
description: Map every public claim about a research result to its evidence in the paper, and calibrate the wording to match. Use before writing or approving any post, thread, abstract, press note or talk about a paper, model or evaluation.
---

# Skill: Claims Ledger

## Purpose
Make sure nothing said in public is stronger than what the research shows.

## Inputs
- The paper, or at least its results, method and limitations sections. An abstract alone isn't enough; say so and mark the ledger incomplete.
- The draft post or list of claims. If there's none, extract the claims a reader would repeat.

## Steps
1. **List each claim** in one sentence, as a reader would retell it.
2. **Locate the evidence:** section, table or figure. No location means `NO EVIDENCE FOUND`.
3. **Name the scope:** models, sizes, datasets, languages, domains, settings.
4. **Check the strength** against the scale below.
5. **Check the uncertainty:** sample size, intervals, seeds or runs. If none is reported, say so.
6. **Rewrite** the claim so wording, scope and evidence match.

## Strength scale
| Evidence | You may say | Not |
| --- | --- | --- |
| One setting, one run | "In one experiment, X was higher" | "X improves" |
| Several settings, with uncertainty | "X improved Y on the tasks we tested" | "X solves Y" |
| Correlation | "X was associated with Y" | "X causes Y" |
| Interval that includes zero | "We didn't detect a difference," plus the range | "No effect," "without any loss" |
| Independent replication | "Others have found the same" | "Proven" |

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. Ask the authors at most five questions, most important first.
- **Percent and percentage points are different.** A fall from 20% to 15% is 5 percentage points, or 25% relative. Give the two original numbers whenever you use either.
- "State of the art" needs the benchmark, the date, the compared systems and comparable conditions. Otherwise cut it.
- Benchmark performance isn't real-world performance. Don't let one stand in for the other.
- Avoid words that imply a mind ("understands," "wants," "knows") unless the paper defines and tests them.
- Never add a citation, number or author statement that isn't in the source.
- If the paper's own abstract overstates its results, flag it. Don't repeat it.

## Output
1. **Ledger table:** Claim · Evidence location · Scope · Verdict (`MATCHES`, `TOO STRONG`, `NO EVIDENCE FOUND`) · Wording that fits.
2. **Must travel with the headline:** the one or two limits that belong beside the main claim.
3. **Questions for the authors.**
4. End with: `Draft ready for review—not published.`
