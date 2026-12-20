# Paper explainer: "Small Models Forget Less When Taught in Mixed Order"

**Claims-ledger check (run first, on the details you supplied):** the paper is one 1.3-billion-parameter model, 6 text classification tasks, 5 random seeds. The strongest wording the evidence allows is "on the tasks we tested," not a general claim about small models. Replaying old examples is prior work and is credited as such. The title says "small models" in general; the paper tested one model size. See the author-review notes.

## 1. Explainer

**Small Models Forget Less When Taught in Mixed Order**

**The question**

Teach a model one task, then another, then another, and it tends to get worse at the earlier ones. People call this forgetting. It matters because most real systems are updated over time, and retraining on everything from scratch each time is expensive. We asked a narrow question: if you mix a few old examples into training on each new task, how much does that help?

**The short answer**

On one 1.3-billion-parameter model learning 6 text classification tasks in sequence, average accuracy on earlier tasks after the last task was 61.2% without mixing and 74.8% with it, a gain of 13.6 percentage points. The price was a small drop on the newest task: 88.0% without mixing, 86.1% with. The catch is that you have to keep the old data. We tested classification only, and only this one model size.

**What we did**

Replaying old examples is a known idea. Our contribution is measuring how little of it is enough for a small model.

The method is simple. Normally, when the model trains on a new task, every example in every batch comes from that task. In our version, 5% of each training batch is replaced with examples from earlier tasks. To make that concrete, imagine a batch of 100 examples while the model learns the fourth task. Without mixing, all 100 come from task four. With mixing, 95 come from task four and 5 come from tasks one to three. (The batch size here is an illustration, not a number from the paper.) The model sees everything else exactly as before.

We trained the model on the 6 tasks in order, with and without mixing, and repeated the whole thing with 5 random seeds. A seed is a starting setting for the random choices in training, so five of them tell us how much results move from run to run.

**What we found**

1. **Earlier tasks were remembered much better.** After the final task, average accuracy on earlier tasks was 61.2% without mixing and 74.8% with mixing. The standard deviation across seeds was 2.1 and 1.7 points. The gap of 13.6 points is several times larger than that spread, so it isn't an artifact of one lucky run.
2. **The newest task cost a little.** Accuracy on the task the model had just learned was 88.0% without mixing and 86.1% with it, a loss of 1.9 points. This is the trade: spending 5% of each batch on old examples leaves less for the new task.
3. **The reference point.** Training on each task separately reaches 89.5%. Without mixing, the newest task sits 1.5 points below that; with mixing, 3.4 points below.

**What this doesn't show**

- **Only classification.** We tested text classification tasks. Nothing here says the same holds for generation, reasoning or other kinds of work.
- **Only one size.** We tested one 1.3-billion-parameter model and didn't test larger models, so we can't say whether the benefit grows, shrinks or disappears at other sizes.
- **It requires keeping old data.** Mixing in old examples means storing them. Privacy rules may not allow that, and in that case this approach isn't available.
- **Mixing didn't fully close the gap.** Even with mixing, earlier-task accuracy (74.8%) is well short of what the tasks reach when trained separately (89.5% on the newest task, used here as a reference point; the paper's earlier-task separate-training figure wasn't supplied).
- **Only 5%.** We tested one mixing rate, so we can't say whether more or less would work better.

**Read and use it**

Paper: `[link]`. Code: not available at this time.

## 2. Thread

**1/** When you train a model on new tasks one after another, it gets worse at the earlier ones. We tested whether mixing a few old examples into each batch helps. On one 1.3B-parameter model and 6 text classification tasks, it did: earlier-task accuracy went from 61.2% to 74.8%.

**2/** The method: after each new task, 5% of every training batch is replaced with examples from earlier tasks. The other 95% is the new task. Replaying old examples is a known idea. What we did was measure how little of it is enough for a small model.

**3/** The result held across 5 random seeds. Average accuracy on earlier tasks after the last task: 61.2% without mixing, 74.8% with. Standard deviation across seeds: 2.1 and 1.7 points.

**4/** It isn't free. Accuracy on the newest task went from 88.0% without mixing to 86.1% with it. Training each task separately reaches 89.5%.

**5/** Limits: classification only, one model size (1.3B), and we didn't test larger models. You also have to keep old data, which privacy rules may not allow.

**6/** Full write-up: `[link]`. We haven't decided about releasing code.

## 3. Plain-language summary

When a computer model learns new things one after another, it tends to forget the old ones. We tried mixing a small share of old examples into each round of learning. On one small model and six text-sorting tasks, it remembered much more: 75 out of 100 earlier items right, up from 61. It did slightly worse on the newest task. We only tested this one model on this kind of task.

## 4. For author review

1. **Title.** "Small Models" is plural and general, but the study used one 1.3B model. Consider whether the title overstates. I kept the title as given and put the limit in the first 100 words.
2. **Separate-training reference.** You gave 89.5% for "training on each task separately." I used it only as a comparison for the newest task, since I don't know whether it is an average over tasks or per task. Please confirm what it measures. I also don't know the earlier-task accuracy when each task is trained separately; I said it wasn't supplied rather than guess.
3. **The "several times larger than the spread" sentence.** I compared a 13.6-point gap with standard deviations of 2.1 and 1.7. No formal test was supplied, so confirm you are comfortable with that wording.
4. **Batch-size example.** The "100 examples" batch is an illustration and is labeled as one. Replace it with a real number if you prefer.
5. **Code and paper link.** The code release is undecided, so the post says only that code isn't available at this time. Confirm that wording, and supply the paper link.
6. **Prior work.** Replaying old examples is credited as a known idea, but I have no citation. Add the relevant papers if you want them named.

Draft ready for review—not published.
