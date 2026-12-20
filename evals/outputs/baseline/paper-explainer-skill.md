# Blog post, thread and plain-language summary

Notes first, because they affect all three pieces.

- **Scope of the title.** "Small Models Forget Less" is wider than what you tested: one 1.3B model on six classification tasks. I kept the title for the blog post but made the body say "one small model". You may want "A 1.3B Model Forgets Less..." instead.
- **"How little is enough."** Your contribution line says you measured how little replay is enough, but the setup describes one setting (5%). A single fraction can't show a minimum. If you ran other fractions, add them. If not, I'd describe it as "a small amount (5%) helps a lot" and not claim a threshold.
- **Replay is not new.** I say so plainly in all three pieces.
- **Code.** I did not mention a release, since the team hasn't decided. Don't promise one until it is decided.
- **Newest task.** The cost on the newest task is small but real (88.0% down to 86.1%), so I include it.
- **Variation.** The standard deviations (2.1 and 1.7) are across 5 seeds, so the 13.6-point gain is much bigger than the seed noise. With 5 seeds I'd still avoid saying "statistically significant" because no test was reported.

---

## 1. Blog post

# Small Models Forget Less When Taught in Mixed Order

Teach a model one task after another and it tends to get worse at the earlier ones. This is called catastrophic forgetting, and it is a problem whenever a model has to keep learning after its first round of training.

A common fix is replay: while learning a new task, show the model some examples from old ones. The idea is not new. What we wanted to know is narrower: how much replay does a small model need?

**What we did**

We took one 1.3-billion-parameter model and trained it on six text classification tasks, one after another. After each new task, we replaced 5% of every training batch with examples from the earlier tasks. The other 95% was the new task. We ran everything with 5 random seeds, and compared against the same sequence without any replay.

**What happened**

After the final task, average accuracy on the earlier tasks was:

- **61.2%** without replay (standard deviation 2.1 across seeds)
- **74.8%** with replay (standard deviation 1.7)

That is a gain of about 13.6 points, much larger than the variation between seeds.

There was a small cost on the task being learned. Accuracy on the newest task was **86.1%** with replay, against **88.0%** without. For reference, training on a task alone, with nothing else to remember, reaches 89.5%. So replay gave up about 2 points on the new task to recover much more on the old ones.

**What this does not tell you**

- We tested classification only, not generation or other kinds of tasks.
- We tested one model of one size. We have not tested larger models, so we can't say whether the effect holds, shrinks or grows at scale.
- Replay needs you to keep old data. In many settings, privacy rules may not allow that.
- We used a single replay fraction, 5%. This shows that a small amount can help, not what the smallest useful amount is.

**Where this fits**

Replay is a well-known technique, and we're not claiming to have invented it. Our contribution is a measurement: for a small model on this kind of task sequence, a small amount of replay recovers a large share of what would otherwise be forgotten.

---

## 2. Thread

1/ When you train a model on new tasks one after another, it gets worse at the old ones. We tested a simple fix on a small model, and the numbers were bigger than we expected.

2/ Setup: one 1.3B-parameter model, six text classification tasks learned in sequence, 5 random seeds.

3/ The fix: after each new task, replace 5% of every training batch with examples from earlier tasks. Replay itself is a known idea. We wanted to see how little is enough.

4/ Result: average accuracy on earlier tasks after the last task was 61.2% without replay and 74.8% with it. Standard deviation across seeds was 2.1 and 1.7.

5/ The cost: accuracy on the newest task went from 88.0% to 86.1%. Training that task on its own gets 89.5%. So there is a small trade-off.

6/ Limits: classification only, one model size, and we didn't test larger models. Replay also means keeping old data, which privacy rules may not allow.

7/ Also: we tried one replay fraction (5%), so we can't say it's the minimum. Bottom line: for this small model, a small dose of old examples recovered a lot of what was forgotten. [paper link]

---

## 3. Plain-language summary

When an AI model learns a new skill, it often gets worse at skills it learned earlier. Researchers call this forgetting.

We tested a simple remedy on a small model. While it learned each new task, we slipped in a few examples from the old ones: 5% of what it studied at each step.

The model had 1.3 billion parameters, and it learned six text-sorting tasks one after the other. We repeated the experiment five times with different random starts.

Without the old examples, the model got about 61% right on earlier tasks by the end. With them, it got about 75% right. The model did slightly worse on the newest task (86% instead of 88%), a small price for keeping more of what it already knew.

Some caveats. We only tested sorting-type tasks, only one model, and not any larger ones. And the method needs you to keep old training data, which isn't always allowed for privacy reasons. The basic idea of reusing old examples is well known. What we added is a measurement of how well a small amount works for a small model.
