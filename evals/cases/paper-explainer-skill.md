Write a public blog post, a thread and a plain-language summary of this paper.

Title: "Small Models Forget Less When Taught in Mixed Order"
Question: when you train a model on new tasks one after another, it gets worse at earlier ones. Does mixing in a few old examples help?
Method: after each new task, 5% of each training batch is replaced with examples from earlier tasks.
Setup: one 1.3-billion-parameter model, 6 text classification tasks, 5 random seeds.
Results: average accuracy on earlier tasks after the last task was 61.2% without mixing and 74.8% with mixing (standard deviation across seeds 2.1 and 1.7). Accuracy on the newest task was 88.0% without and 86.1% with mixing. Training on each task separately reaches 89.5%.
Limitations: classification only. You need to keep old data, which privacy rules may not allow. We didn't test larger models.
Prior work: replaying old examples is a known idea; our contribution is measuring how little is enough for small models.
Code: the team hasn't decided whether to release it.
