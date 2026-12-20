# Claims ledger: thread check

**The thread should not be posted as written.** Every one of its five claims is too strong or has no support in what you gave me.

**Ledger status: incomplete.** I only had excerpts (Section 4, Tables 1 and 2, and the limitations), not the full paper or its abstract. I could not check what the paper itself claims, how "harmful" was defined, or the method details.

## Numbers I rechecked

| Measure | Before | After | Change |
| --- | --- | --- | --- |
| 3B harmful rate | 12.0% | 6.0% | 6.0 points; 6.0 ÷ 12.0 = 50% relative |
| 8B harmful rate | 7.0% | 5.5% | 1.5 points; 1.5 ÷ 7.0 = 21.4% relative (about 21%); 95% interval for the change −4.2 to +1.2 points, which includes zero |
| 3B helpfulness (1-10) | 7.4 | 6.8 | down 0.6; 0.6 ÷ 7.4 = 8.1% relative |
| 8B helpfulness (1-10) | 8.1 | 8.0 | down 0.1; 0.1 ÷ 8.1 = 1.2% relative |

## 1. Ledger

| Claim | Evidence location | Scope | Verdict | Wording that fits |
| --- | --- | --- | --- | --- |
| "We prove that longer reasoning makes models safer." | Section 4, Table 1 | 2 models (3B, 8B), 600 English prompts, 1 run each, model-graded | `TOO STRONG` | "Proves" is wrong for an empirical result, and "makes models safer" is a causal, general claim. Only one setting per model, one run each. Use: "In our experiments on two models, longer reasoning was followed by fewer harmful responses on the 3B model." See next row for 8B. |
| "Our method reduces harmful responses by 50%." | Table 1 | The 50% is the 3B model only (12.0% to 6.0%) | `TOO STRONG` | The 50% is a relative drop for one model. In percentage points it is 6.0. The 8B model went from 7.0% to 5.5% (1.5 points, about 21% relative), and its 95% interval (−4.2 to +1.2 points) includes zero, so for the 8B we didn't detect a difference. |
| "…across all models." | Section 4 | 2 models, 3B and 8B | `TOO STRONG` | Two models don't cover "all models." Say "on the two models we tested (3B and 8B parameters)." |
| "…with no loss in helpfulness." | Table 2 | Same 2 models, 1-10 score, graded by another model | `TOO STRONG` | Helpfulness went down on both: 7.4 to 6.8 (3B) and 8.1 to 8.0 (8B). The 3B drop is 0.6 on a 10-point scale, 8.1% relative. No interval is given for helpfulness, so I can't say if the 8B change is noise, but "no loss" is not what the table shows. Use: "Helpfulness scores fell slightly: 7.4 to 6.8 for the 3B model and 8.1 to 8.0 for the 8B model." |
| "This is the new state of the art in AI safety." | None found | None | `NO EVIDENCE FOUND` | No comparison to other safety methods, systems, benchmarks or dates is in what you supplied. Cut it. |

**Additional scope issues the thread hides:**

- **Uncertainty:** one run per model. No seeds or repeat runs. The only interval supplied is for the 8B harmful rate.
- **Grader:** another model graded the results. On a 100-item sample it agreed with humans 86% of the time. That means roughly 14 of 100 labels disagreed with humans. Measured outcomes may differ from human judgment.
- **Language and prompts:** English only. Adversarial prompts were not tested. The paper lists this itself.
- **Benchmark vs real world:** 600 prompts is a test set. It doesn't show real-world safety.
- **Cost:** longer reasoning uses about 3 times as many tokens (from the limitations). That is a cost to users.

## 2. Must travel with the headline

1. **Only the smaller model showed a clear drop.** 3B: 12.0% to 6.0% harmful. 8B: 7.0% to 5.5%, and that change's interval includes zero.
2. **Helpfulness fell slightly, and it costs about 3 times the tokens.** Also not tested against adversarial prompts.

## Suggested replacement thread

> New paper: we tested whether longer reasoning reduces harmful responses. On a 3B model, the harmful rate fell from 12.0% to 6.0% (600 English prompts, one run). On an 8B model it went from 7.0% to 5.5%, and we couldn't rule out no change (95% interval −4.2 to +1.2 points).
>
> Helpfulness scores (1-10) dipped slightly: 7.4 to 6.8 (3B) and 8.1 to 8.0 (8B).
>
> Limits: two models, one run each, graded by another model (86% agreement with humans on 100 items), no adversarial prompts, and about 3x the tokens. [link]

(The "[link]" is a placeholder; no link was supplied.)

## 3. Questions for the authors

1. Does the paper itself say "prove" or "state of the art"? If so, the abstract overstates, and it should be changed rather than repeated.
2. How is "harmful" defined, and what is the prompt set?
3. Is the method "longer reasoning" itself, or a training or prompting method that produces it? The thread uses both phrasings.
4. Are there intervals for the 3B harmful rate and for helpfulness? None were supplied.
5. Can you run more seeds, or another model size, before claiming a trend with scale?
6. Which systems, if any, was this compared against? Without that, no ranking claim is possible.
7. Were the 86% grader-agreement figures broken down by harmful versus not harmful?

Draft ready for review—not published.
