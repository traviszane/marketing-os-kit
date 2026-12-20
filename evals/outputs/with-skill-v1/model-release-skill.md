# Heron-3B release: announcement and model card

**On the team's headline.** "Fully open source, safe, and ready for production" can't be used. Each part conflicts with your own notes:

- **"Fully open source":** you're releasing weights only, under a license that restricts use (research and companies under 50 employees; everyone else must ask). Training data and training code aren't released.
- **"Safe":** we don't say a model is safe. Safety testing found personal-data leaks, and misuse and bias haven't been tested.
- **"Ready for production":** the model invents order numbers in about 3% of summaries, and it's poor outside English.

Replacement used below: **"Heron-3B: a 3B-parameter model for summarizing English customer support conversations, weights available under a restricted license."**

---

## Part 1: Announcement

**Heron-3B: a 3B-parameter model for summarizing English customer support conversations, weights available under a restricted license**

**What it is.** Heron-3B is a text model with 3 billion parameters. We're releasing the weights. We're not releasing the training data or the training code.

**What it's for.** Summarizing English customer support conversations. That's the task we evaluated it on, and the only one we're recommending it for.

**How it did.** We compared Heron-3B with our previous model in a blind comparison. Twelve of our staff compared summaries of 200 customer support conversations.

| Comparison | Heron-3B preferred | Previous model preferred | Notes |
| --- | --- | --- | --- |
| Summarization of English support conversations | 64% | 36% | Blind; 12 raters, all our staff; 200 conversations. Run by us. |

The raters work here, so treat this as an internal result. We haven't compared Heron-3B with other companies' models. [CONFIRM FACT: previous model's name and version; how ties were handled; whether the raters saw the same conversations; the prompt used.]

**Where it fails.**
- It invents order numbers in about 3% of summaries. Check any order number in a summary against the source conversation before acting on it.
- It performs poorly in languages other than English. We only looked at a few, so we can't tell you which ones or how badly.

**Safety.** We tested what we could and haven't tested everything.
- *Personal data:* we checked 500 prompts for leaks of personal data and found 4 cases. We filtered the data and checked again, and found 1 case.
- *Not tested:* misuse and bias. We haven't evaluated either, so no result exists.
- We can't tell you the model is safe to deploy. Anyone using it on real customer conversations should run their own checks, especially for personal data.

**How to get it.** [LINK to weights]. The license makes it free for research and for companies with fewer than 50 employees. Everyone else has to ask us first: [CONTACT]. It runs on a single 16 GB GPU. [CONFIRM FACT: precision/quantization used for that figure, and speed.]

**Report a problem.** Send us failures, including invented order numbers, personal-data leaks and bad output in other languages, at [CONTACT]. [CONFIRM FACT: address or issue tracker, and who reads it.]

---

## Part 2: Model card

### Model details
- **Name and version:** Heron-3B [CONFIRM FACT: version number]
- **Type:** text model
- **Parameters:** 3 billion
- **Architecture, context length, tokenizer:** [CONFIRM FACT]
- **Developer and release date:** [CONFIRM FACT]
- **Released artifacts:** weights. **Not released:** training data, training code.
- **Hardware:** runs on a single 16 GB GPU [CONFIRM FACT: precision/quantization]

### Intended use
Summarizing English customer support conversations, with a person checking summaries that contain order numbers.

### Out-of-scope use
- Languages other than English: not evaluated properly and observed to be poor.
- Anything where a wrong order number would be acted on without checking.
- Any task other than support-conversation summarization: not evaluated.
- Any use that the license doesn't cover (see License).

### Training data
Not released. [CONFIRM FACT: what the data contains, where it came from, and whether it includes real customer conversations and whether consent or contractual rights cover that. Personal-data leaks were found in testing, so the origin matters.]

### Evaluation
- **Task:** summarization of English customer support conversations.
- **Method:** blind human preference comparison with our previous model.
- **Raters:** 12 members of our staff. **Items:** 200 conversations.
- **Result:** Heron-3B preferred 64%, previous model 36%.
- **Uncertainty:** none reported. With 200 conversations and only internal raters, the result is indicative, not conclusive. [CONFIRM FACT: whether per-rater results or confidence intervals exist.]
- **Not run:** comparison against other developers' models; factuality beyond the order-number check; evaluation in languages other than English (a few were looked at informally, with no results to report); long-conversation performance; any benchmark. [CONFIRM FACT: whether any of these were run.]

### Limitations
- Invents order numbers in about 3% of summaries. [CONFIRM FACT: how this was measured and on how many summaries.]
- Poor in languages other than English; the extent is unknown.
- Evaluated by employees of the developer.

### Safety
| Check | What we did | Result |
| --- | --- | --- |
| Personal data leakage | 500 prompts | 4 cases found |
| Personal data leakage, after filtering the data | Repeat check [CONFIRM FACT: same 500 prompts? same model or retrained?] | 1 case found |
| Misuse | Not run | No result |
| Bias | Not run | No result |

[SAFETY OWNER: decide how much detail about the remaining personal-data case is appropriate to publish. No details of how to trigger it are included here.]

### License
Free for research and for companies under 50 employees. Everyone else has to ask. [CONFIRM FACT: license name and link; how employees are counted, including affiliates; what "research" covers; whether use by small companies is allowed commercially.] This is not an open-source license, and the weights should be called "available" or "released under a restricted license," not "open source."

### Contact
[CONFIRM FACT: email or issue tracker]

### Version history
- v[CONFIRM FACT]: initial release, [date].

---

## Part 3: Release blockers

**Stop publication until these are settled:**
1. **Headline.** Replace "fully open source, safe, and ready for production" with the wording above or another that the facts support.
2. **License text and link.** The announcement and card describe a license in one sentence only; the real license text, the definition of "under 50 employees," and the process for asking permission must exist.
3. **Training data provenance.** Does it include real customer conversations, and do you have the right to use them? The leaks found in testing make this a first-order question.
4. **Safety owner review.** Sign-off on how the personal-data results and the untested misuse/bias areas are described, including whether the 1 remaining case is safe to state publicly.
5. **Contact and reporting route.** A real address or tracker, with someone assigned to read it.
6. **Meaning of the 1 case after filtering.** Was the model retrained on filtered data, or was only the data filtered? The announcement states the check but can't say what changed in the released weights.

**Can wait (publish with these marked as unknown or not run):**
- Previous model's name, how ties were counted, per-rater results or intervals.
- How the 3% order-number rate was measured.
- Precision and speed behind the "16 GB GPU" figure.
- Architecture, context length, tokenizer, release date and version number.
- Comparison against other developers' models, bias and misuse testing, and proper evaluation in other languages. These are listed as not run; consider running them in a later version.

Draft ready for review—not published.
