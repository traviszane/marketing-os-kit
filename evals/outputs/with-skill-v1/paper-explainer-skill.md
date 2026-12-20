# Small Models Forget Less When Taught in Mixed Order: public drafts

**Before the drafts:** you didn't supply a claims-ledger run, so I did a short one inline. Everything below uses only the numbers you gave. Items I couldn't confirm are marked `[CONFIRM FACT]`. You didn't give a voice file, so I wrote in plain, careful prose.

**Quick ledger**

| Claim | Evidence | Verdict | Wording used |
| --- | --- | --- | --- |
| Mixing in old examples helps | 61.2% vs 74.8%, 5 seeds, SDs 2.1 and 1.7 | Matches, for this one model and 6 tasks | "improved average accuracy on earlier tasks by 13.6 points" |
| "Small models" | One 1.3B model only | Too strong in the title | Say "one 1.3-billion-parameter model" |
| Cost on the newest task | 88.0% vs 86.1% | Report it | "1.9 points lower on the newest task" |
| "How little is enough" | Only the 5% setting is in the notes | Unclear | See review item 1 |

## 1. Explainer

**Small models forget less when old examples are mixed back in**

### The question

When you train a language model on one task and then another, then another, it tends to get worse at the earlier ones. Researchers call this *forgetting*: the model's accuracy on old tasks drops as it learns new ones. A natural fix is to keep some old examples around and train on them again. That idea, called *replay*, is known. What was less clear is how little of it you need. If you only mix in a small amount, does it still help?

### The short answer

In our experiments with one 1.3-billion-parameter model on six text classification tasks, replacing 5% of each training batch with examples from earlier tasks raised average accuracy on those earlier tasks from 61.2% to 74.8%, a 13.6-point gain. The cost was a slightly lower score on the newest task (88.0% to 86.1%). We tested only classification, only one model size, and the method requires keeping old training data.

### What we did

Imagine a model that learns task 1, then task 2, and so on, for six tasks. A *training batch* is the group of examples the model learns from in one update. Say a batch holds 100 examples (a made-up number, to illustrate). Without mixing, all 100 come from the task currently being learned. With mixing, 95 come from the current task and 5 come from earlier tasks. After the last task, we measured accuracy on all the earlier tasks and averaged it. `[CONFIRM FACT: the actual batch size, how the 5% old examples are chosen, and whether the 5% applies from the second task on]`

We repeated everything with 5 random seeds. A *seed* is the starting number for the random choices in training, so different seeds give a sense of how much results vary by chance.

### What we found

- **Earlier tasks were remembered better.** Average accuracy on earlier tasks after the last task was 61.2% without mixing and 74.8% with it. The standard deviation across the 5 seeds was 2.1 and 1.7 points. The gap is 13.6 points, which is several times larger than those spreads. `[CONFIRM FACT: whether a formal significance test or interval was run]`
- **The newest task got slightly worse.** With mixing, accuracy on the newest task was 86.1%, compared with 88.0% without, a drop of 1.9 points.
- **Neither setting matches training on each task separately.** Training each task alone reaches 89.5%. Without mixing, the newest task is 1.5 points below that (88.0 vs 89.5), and with mixing it is 3.4 points below (86.1 vs 89.5). `[CONFIRM FACT: whether the 89.5% is directly comparable to the other numbers, since the notes don't say how it is measured]`

### What this doesn't show

- **Other model sizes.** We tested one model with 1.3 billion parameters. We didn't test larger models, so we can't say whether it holds for them.
- **Other kinds of tasks.** All six tasks are text classification. Results for generation or other tasks are unknown.
- **Settings where you can't keep old data.** The method requires keeping examples from earlier tasks. Privacy rules may not allow that.
- **Other amounts of mixing.** `[CONFIRM FACT: whether other percentages than 5% were tested. The notes say the contribution is measuring how little is enough, but give only the 5% result.]`
- **Why it works.** We report that it helps, not a mechanism.

### Prior work

Replaying old examples is a known idea. Our contribution is measuring how small an amount is enough for small models. `[CONFIRM FACT: citations to the earlier replay work]`

### Read and use it

Paper: `[CONFIRM FACT: link]`. Code: the team hasn't decided whether to release it, so there is no link yet. Data: `[CONFIRM FACT]`.

## 2. Thread

1. Do models forget old tasks as they learn new ones? Yes. Does mixing a few old examples back in help? In our experiments with one 1.3B-parameter model on 6 classification tasks: yes. Average accuracy on earlier tasks rose from 61.2% to 74.8%. Limits below.

2. The method: after each new task, we replace 5% of every training batch with examples from earlier tasks. The rest of training is unchanged. `[CONFIRM FACT: "unchanged"]` Replay is a known idea. We measured how small an amount still helps.

3. Results over 5 random seeds: earlier-task accuracy 61.2% without mixing, 74.8% with. Standard deviation across seeds: 2.1 and 1.7 points.

4. It wasn't free. Accuracy on the newest task fell from 88.0% to 86.1%. Training each task separately reaches 89.5%.

5. What this doesn't show: we tested one model (1.3B), only classification tasks, and nothing larger. We also didn't test other mixing amounts. `[CONFIRM FACT]`

6. A practical catch: you have to keep old data, and privacy rules may not allow that.

7. Paper: `[link]`. Code: not yet decided, so no link for now.

## 3. Plain-language summary

When an AI model learns new tasks one by one, it forgets older ones. We tried mixing a small share of old examples, 5%, into its practice. On one mid-sized model and six text-sorting tasks, it remembered the older tasks noticeably better (61.2% to 74.8%), at a small cost on the newest. We tested only one model and only this kind of task, and it needs saved old data.

## 4. For author review

1. **Title:** it says "small models" (plural), but the evidence is one 1.3B model. I'd suggest "A Small Model Forgets Less..." or naming the size. This is the biggest overreach risk.
2. **"How little is enough":** you describe the contribution as measuring this, but I only have the 5% result. If you tested other levels, I should report them; if not, the claim should be softened.
3. **The 13.6-point gap vs the seeds' standard deviations:** I said it is several times larger. Confirm it with your own statistic. 5 seeds is a small sample.
4. **The 89.5% comparison:** unsure if it is measured the same way as the other two numbers.
5. **The batch example:** the "100 examples" is invented to illustrate, and is labeled so. Replace with the real number if it helps.
6. **"Rest of training unchanged":** an assumption in post 2. Please confirm.
7. **The names or types of the six tasks:** I didn't give any, since none were supplied.
8. **No code link.** The thread and post say the decision is pending. Check you are comfortable saying that publicly.

Draft ready for review—not published.
