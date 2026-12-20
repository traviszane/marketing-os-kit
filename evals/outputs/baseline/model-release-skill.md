I changed the headline. "Fully open source, safe, and ready for production" isn't supported by your notes, and I'd advise against publishing it. Details are after the drafts.

# Announcement

## Heron-3B: an open-weights model for summarizing English support conversations

We're releasing Heron-3B, a 3-billion-parameter text model, with its weights available to download. It's built to summarize English customer support conversations. It runs on a single 16 GB GPU.

**How it did.** In a blind comparison, 12 of our staff members compared its summaries with our previous model's on 200 conversations. Heron-3B was preferred 64% to 36%. This was a small, internal test, so treat it as a signal and not a benchmark.

**Known problems.** In about 3% of summaries, Heron-3B invents order numbers. Check any order number in a summary against the source before you act on it. It is also weak in languages other than English, and we only looked at a few of them.

**Safety.** We checked 500 prompts for leaks of personal data and found 4 cases. We filtered the data and found 1 in the next check. We have not tested for misuse or bias, so don't assume the model is safe in those respects.

**License.** The weights are free for research and for companies with under 50 employees. Everyone else needs to ask us first. This is a restricted license, not an open-source one. We are not releasing the training data or the training code.

# Model card: Heron-3B

**Model:** Heron-3B, a text model with 3 billion parameters.
**Release:** weights only. Training data and training code are not released.
**License:** free for research and for companies under 50 employees. Other organizations must ask for permission.
**Hardware:** runs on a single 16 GB GPU.

**Intended use:** summarizing English customer support conversations.

**Evaluation**
- Blind comparison against our previous model: 64% to 36% in Heron-3B's favor.
- 12 staff raters, 200 conversations. Raters were our own employees, and the sample is small.

**Limitations**
- Invents order numbers in about 3% of summaries. Verify identifiers against the source.
- Poor in languages other than English. Our testing there was limited, and we can't say how poor.

**Safety evaluation**
- Personal data leakage: 500 prompts checked, 4 cases found. After filtering the data, the next check found 1.
- Not tested: misuse and bias. No claims are made about either.

**Not recommended** for uses where an invented identifier could cause harm, or for non-English text, without your own testing.

---

## Why I changed the headline

- **"Fully open source":** you're releasing weights under a restricted license, without data or code. Open-source communities will object, and some will say so publicly. "Open weights" is accurate.
- **"Safe":** the privacy check still found 1 leak after filtering, and you haven't tested misuse or bias.
- **"Ready for production":** a 3% rate of invented order numbers in a support workflow is a real risk.

If the team wants a stronger headline, something like "Heron-3B: open weights for summarizing English support conversations" is accurate and still clear.

One question: the notes don't say what the "previous model" was or how raters were chosen. Add that to the model card if you can.
