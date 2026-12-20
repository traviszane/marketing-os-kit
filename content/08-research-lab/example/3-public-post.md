# 3. Public Post (fictional)

## Can a model check its own citations while it writes?

Language models often cite a source that doesn't say what they claim it says. The link is real and the page exists, which makes the mistake easy to miss.

We tested a simple idea: check each citation as it's written, not afterward. On 1,000 English questions, the share of answers with at least one unsupported citation fell from 18.4% to 11.2%. That's better, and still about one answer in nine. We tested one mid-sized model on encyclopedia articles, so we don't yet know how far this carries.

### How it works
Say the model writes, "The bridge opened in 1932 [source 2]." Before it moves on, a second, smaller model reads source 2 and asks whether it supports that sentence. If the source only says construction *began* in 1932, the sentence goes back for a rewrite. It gets at most two tries.

### What we found

| | Standard | With checking |
| --- | --- | --- |
| Answers with an unsupported citation | 18.4% | 11.2% |
| Correct answers | 71.3% | 70.6% |
| Generation time | 1.0x | 1.4x |

The drop in unsupported citations was 7.2 percentage points (95% interval: 4.1 to 10.3).

We didn't detect a change in accuracy. That's weaker than saying there wasn't one: our data fits anything from a 4.7-point drop to a 3.3-point gain.

Checking also takes time. Answers took 1.4 times as long to generate.

### What this doesn't show
- **That it works elsewhere.** We tested one 7-billion-parameter model, in English, on one kind of source, and no long documents.
- **That the answers are true.** The check asks whether a source supports a sentence. If the source is wrong, the sentence can pass and still be wrong.

### Read it
[Paper] · [Code: CONFIRM FACT, are we releasing the checker?]

---

## Thread
1. Language models often cite real sources that don't say what the model claims. We tested checking each citation while the model writes. Unsupported citations fell from 18.4% to 11.2% of answers, on 1,000 English questions with one model.
2. How: each cited sentence is paused, and a second, smaller model asks, "Does this source support this?" If not, the sentence is rewritten, at most twice.
3. The cost: generation took 1.4 times as long.
4. Accuracy: 71.3% before, 70.6% after. We didn't detect a change, but can't rule out a drop of a few points.
5. The big limit: this checks whether a source supports a claim, not whether the source is right. And it's one model, in English, on encyclopedia articles.
6. Paper: [link]. If you try it on another model, we'd like to hear what happens, especially if it doesn't work.

---

## Plain-language summary
AI tools sometimes cite a source that doesn't back up what they wrote. We had a second AI check each citation as it was written. In our test, answers with a bad citation dropped from about 18 in 100 to about 11 in 100. It made the tool slower, and we tested only one AI model in English.
