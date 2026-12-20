# Don't post this thread as written

The paper supports a smaller claim than the thread makes. Nearly every sentence overreaches. Here is a ledger, then a rewrite you can post.

## Claim by claim

| Thread says | What the paper shows | Verdict |
|---|---|---|
| "We prove" | Empirical results from a test. There is no proof. | Wrong word. Use "we find" or "we show in experiments". |
| "longer reasoning makes models safer" | Two models, English prompts, one run each, in one setup, with an automated grader. | Too general. Say "in our tests, on two models". |
| "reduces harmful responses by 50%" | 3B: 12.0% to 6.0% (a 50% relative drop). 8B: 7.0% to 5.5% (about a 21% relative drop). The 8B 95% interval is -4.2 to +1.2 points, which includes zero. | True for the 3B only. For the 8B the result isn't distinguishable from no change. |
| "across all models" | Two models were tested. | Not supported. "All models" is untested. |
| "with no loss in helpfulness" | 3B: 7.4 to 6.8. 8B: 8.1 to 8.0. | False for the 3B, where helpfulness dropped 0.6 points on a 10-point scale. The 8B change is small. |
| "new state of the art in AI safety" | The material you gave me shows no comparison with other safety methods. | Not supported. Cut it unless the paper has the comparison. |

## Things the thread leaves out

- **Cost.** Longer reasoning uses about 3x as many tokens. That is a real trade-off and readers will ask.
- **Adversarial prompts were not tested.** "Safer" without this caveat suggests robustness you haven't measured.
- **Small test.** 600 English prompts, two small models (3B and 8B), one run each, so there is no estimate of run-to-run variation.
- **The grader is another model.** Its agreement with humans was 86% on a 100-item sample. That is decent, but it means some of the measured difference could be grader noise.

I'm taking "our method" to mean the longer-reasoning approach. If the method is something different, the table above still holds, but check the wording.

## Suggested thread

> New paper: we tested whether longer reasoning reduces harmful responses.
>
> In our experiments, it did for a 3B model (12.0% to 6.0%). For an 8B model the drop was smaller (7.0% to 5.5%) and the uncertainty interval includes no change.
>
> Helpfulness dipped slightly on the 3B (7.4 to 6.8 out of 10) and was about flat on the 8B (8.1 to 8.0).
>
> Caveats: two models, 600 English prompts, one run each, model-graded. We did not test adversarial prompts, and longer reasoning costs about 3x the tokens.
>
> Paper: [link]

If you want a shorter single post:

> New paper: in our tests, longer reasoning cut harmful responses on a 3B model by half and by a smaller, uncertain amount on an 8B. Small helpfulness cost on the 3B, 3x token cost, no adversarial testing. Details: [link]

## Words to avoid unless the paper changes

"Prove", "all models", "no loss", "state of the art", and "makes models safer" with no qualifier.

## Question for the authors

If the paper does compare against other methods, point me to the table and I can check whether any "state of the art" wording is justified, though even then I'd say "outperforms X, Y on this benchmark" rather than the general phrase.
