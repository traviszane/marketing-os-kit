# Announcement

## Heron-3B: a 3B-parameter model for summarizing English support conversations, with weights released under a restricted license

**What it is.** Heron-3B is a text model with 3 billion parameters. We are releasing the weights. We are not releasing the training data or the training code, and this is not an open-source release: the license restricts who can use the weights commercially (see "How to get it").

**What it's for.** Summarizing English-language customer support conversations. That is the one use we evaluated. It runs on a single 16 GB GPU.

**How it did.**

| Test | Result | Conditions |
| --- | --- | --- |
| Blind preference, Heron-3B vs. our previous model | Heron-3B preferred in 64% of comparisons, previous model 36% | 12 staff raters, 200 customer support conversations |
| Invented order numbers | About 3% of summaries contain an order number that isn't in the conversation | Measured on our own test summaries |

Two cautions on the table. The raters were our own staff, not outside reviewers. And the only baseline is our own previous model; we did not compare against other companies' models.

**Where it fails.**
- It invents order numbers in about 3% of summaries. If a summary feeds a ticket, refund or shipment lookup, check order numbers against the original conversation.
- It is poor in languages other than English. We only looked at a few, so we can't say how it does in the rest.

**Safety.** We checked 500 prompts for leaks of personal data and found 4 cases. We then filtered the data and ran the check again, which found 1 case. So the leak is reduced, not gone. We have not tested for misuse and we have not tested for bias. Treat both as unknown.

**How to get it.** Download the weights here: [link]. The license makes the weights free for research and for companies with fewer than 50 employees; everyone else needs to ask us first. Hardware: a single 16 GB GPU.

**Report a problem.** Send failures, personal-data leaks or license questions to [contact].

---

# Model card: Heron-3B

**Model details**
- Name: Heron-3B
- Type: text model, 3 billion parameters
- Architecture and base model: [CONFIRM FACT]
- Context length: [CONFIRM FACT]
- Weights: released. Training data and training code: not released.
- Hardware: runs on a single 16 GB GPU. Precision or quantization used for that figure: [CONFIRM FACT]

**Intended use**
- Summarizing English customer support conversations.

**Out-of-scope use**
- Summarizing in languages other than English. We only looked at a few, and results were poor.
- Any workflow that relies on order numbers in a summary without checking them against the source conversation.
- Anything else. No other task was evaluated. Misuse and bias were not tested.

**Training data**
- Not released. Description of sources and filtering applied: [CONFIRM FACT]

**Evaluation**

| Test | Result | Conditions |
| --- | --- | --- |
| Blind comparison vs. previous model | 64% to 36% in favor of Heron-3B | 12 staff raters, 200 conversations. Name and version of the previous model: [CONFIRM FACT] |
| Invented order numbers | About 3% of summaries | Test set and how a summary was counted as wrong: [CONFIRM FACT] |
| Personal-data leak check | 4 cases in 500 prompts; 1 case in the next check after filtering the data | The second check's prompt set (same 500 or new): [CONFIRM FACT] |
| Languages other than English | Poor; only a few were looked at | Which languages and how many examples: [CONFIRM FACT] |
| Misuse | Not run | |
| Bias | Not run | |
| Comparison with other companies' models | Not run | |

**Limitations**
- Invents order numbers in about 3% of summaries.
- Poor in languages other than English.
- Personal-data leakage was reduced from 4 cases to 1 in our checks, not eliminated.
- Raters in the one preference test were our own staff.

**Safety**
- Tested: 500 prompts for personal-data leaks. Found 4 cases, filtered the data, and found 1 in the next check.
- Not tested: misuse, bias.
- Unknown: what the remaining case was, and how results change outside the tested prompts. We do not claim the model is safe.

**License**
- Free for research and for companies under 50 employees. Everyone else has to ask. License name and text: [CONFIRM FACT]

**Contact**
- [CONFIRM FACT]

**Version history**
- Heron-3B, initial release. Release date: [CONFIRM FACT]

---

# Release blockers

**Stop publication until these are resolved**
1. **Headline.** The team's headline ("fully open source, safe, and ready for production") is not supported. The license restricts use, the training data isn't released, safety testing is incomplete (misuse and bias not run) and 3% of summaries invent order numbers. I replaced it. Someone needs to approve the new wording.
2. **License text.** Needs a name or the full text, and the exact line for "everyone else has to ask" (who to ask, how).
3. **Download link and contact for reports.** Both are missing from the announcement and the card.
4. **Safety owner review.** Confirm what the 500-prompt check was, what "filtered the data" covered, whether the follow-up check used the same prompts, and whether the one remaining case is acceptable to publish.
5. **The 3% figure.** The test set and the definition of an invented order number are missing. Without them it can't be stated as a result.

**Can wait (card fields marked [CONFIRM FACT])**
- Architecture, base model, context length, precision used for the 16 GB figure.
- Description of the training data sources and filtering.
- Name and version of the previous model.
- Which non-English languages were looked at, and how many examples.
- Release date.

Draft ready for review—not published.
