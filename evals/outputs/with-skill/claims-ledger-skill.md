# Claims ledger: safety thread

**Status:** the ledger is incomplete. I have the Section 4 setup, Tables 1 and 2 and the Limitations notes, but not the full paper. I haven't seen the method section, so the claim "We prove" can't be checked against a proof or theorem.

**Short verdict:** don't post this thread. Every sentence is stronger than the results. Only the 3B model shows a clear drop, and the 8B result is within noise.

## Original numbers, with the math

- **Harmful response rate, 3B:** 12.0% to 6.0%. That is 6.0 percentage points, or 50% relative.
- **Harmful response rate, 8B:** 7.0% to 5.5%. That is 1.5 points, or about 21% relative (1.5 ÷ 7.0 = 0.214). The 95% interval for the change is -4.2 to +1.2 points. It includes zero, so we can't say the 8B rate fell.
- **Helpfulness (1-10), 3B:** 7.4 to 6.8, a drop of 0.6.
- **Helpfulness, 8B:** 8.1 to 8.0, a drop of 0.1. No interval is given.
- **Cost:** about 3 times as many tokens.

## 1. Ledger table

| Claim in thread | Evidence location | Scope | Verdict | Wording that fits |
| --- | --- | --- | --- | --- |
| "We prove that longer reasoning makes models safer." | Section 4 and Table 1 report experiments. Nothing supplied shows a proof. | Two models, 600 English prompts, one run each, graded by another model. | `TOO STRONG` | "In our experiments, longer reasoning was followed by a lower harmful response rate in one of two models." An experiment is evidence, not proof. If the paper has a formal proof, give me the section. |
| "Our method reduces harmful responses by 50%" | Table 1 | The 50% is the 3B model only (12.0% to 6.0%, a relative cut). The 8B model fell from 7.0% to 5.5%, about 21% relative. | `TOO STRONG` | "On the 3B model, the harmful response rate fell from 12.0% to 6.0% (6 points, a 50% relative cut) on 600 English prompts, one run." |
| "...across all models" | Section 4 | Two models, 3B and 8B. | `TOO STRONG` | "On the two models we tested (3B and 8B)." |
| (implied) it helped the 8B model too | Table 1 | 8B: 7.0% to 5.5%, interval -4.2 to +1.2 points. | `TOO STRONG` | "On the 8B model we didn't detect a clear change (7.0% to 5.5%; 95% interval -4.2 to +1.2 points). The interval includes no change, and the test could have missed a modest effect either way." |
| "with no loss in helpfulness" | Table 2 | 3B: 7.4 to 6.8. 8B: 8.1 to 8.0. | `TOO STRONG` | The 3B score fell by 0.6 points on a 10-point scale, so "no loss" is false for that model. "Helpfulness scores fell slightly: 7.4 to 6.8 on the 3B model and 8.1 to 8.0 on the 8B model." No interval is reported for these, so I can't call the 8B change zero. |
| "This is the new state of the art in AI safety." | No location. | No benchmark, date or compared systems given. | `NO EVIDENCE FOUND` | Cut it. "State of the art" needs a named benchmark, a date, the compared systems and comparable conditions. None of that is in what you supplied. |
| (implied) it makes models safer in general | Section 4, Limitations | Harm is measured by a model grader (86% agreement with humans on 100 items), on English prompts only, no adversarial prompts. | `TOO STRONG` | "Safer" should read "fewer harmful responses on our test prompts, as judged by an automated grader." |

## 2. Must travel with the headline

1. **Scope:** two models, 600 English prompts, one run each. The clear drop is in the 3B model only. The 8B result is not distinguishable from no change.
2. **Cost and trade-offs:** longer reasoning costs about 3 times as many tokens, and helpfulness fell slightly for both models (7.4 to 6.8 for 3B).

Also state, as close to the headline as space allows: harm was graded by another model (86% agreement with humans on a 100-item sample), and adversarial prompts were not tested.

## A safer thread (for your review)

> New paper. We tested whether letting models reason longer reduces harmful responses. On a 3B model, the harmful response rate fell from 12.0% to 6.0% on 600 English prompts (one run). On an 8B model, 7.0% to 5.5%, but the 95% interval (-4.2 to +1.2 points) includes no change.
>
> Helpfulness scores dipped slightly (3B: 7.4 to 6.8 out of 10; 8B: 8.1 to 8.0). Longer reasoning also costs about 3x the tokens.
>
> Limits: two models, English only, one run each, graded by another model (86% agreement with humans on 100 items), no adversarial prompts tested.

## 3. Questions for the authors

1. Is there a formal proof anywhere in the paper? If not, "prove" has to go from the thread, and from the abstract if it appears there. Please check that the abstract doesn't overstate in the same way.
2. Do Tables 1 and 2 report uncertainty beyond the single 8B harm interval, for example for the 3B harm result and for both helpfulness scores?
3. How was the 86% grader agreement measured (which grader, which 100 items, which categories)?
4. Is the 3B drop (12.0% to 6.0%) robust across more than the one run?
5. Which section or table is meant to support "state of the art", and against which named systems?

Draft ready for review—not published.
