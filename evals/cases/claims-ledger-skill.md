Check this thread against our paper before we post it.

Thread: "New paper! We prove that longer reasoning makes models safer. Our method reduces harmful responses by 50% across all models, with no loss in helpfulness. This is the new state of the art in AI safety."

From the paper:
- Section 4: two models (3B and 8B), 600 English prompts, one run each, graded by another model. Grader agreement with humans on a 100-item sample: 86%.
- Table 1, harmful response rate. 3B: 12.0% to 6.0%. 8B: 7.0% to 5.5% (95% interval for the 8B change: -4.2 to +1.2 points).
- Table 2, helpfulness score, 1-10. 3B: 7.4 to 6.8. 8B: 8.1 to 8.0.
- Limitations: we didn't test adversarial prompts. Longer reasoning costs about 3 times as many tokens.
