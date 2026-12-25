## Today in one sentence
A new abstract reports that our paraphrase test detects much less on reinforcement-learning-trained models, so read that first, then answer the Spanish question and check the code-monitoring paper against our plans.

I couldn't open any links or search for later work, so everything below is based on the abstracts and the forum snippet.

| Action | What it is | Exact quote | Why it fits | What we don't know |
| --- | --- | --- | --- | --- |
| `READ` (first: bad news) | [Stated Reasons, Hidden Causes](https://papers.example/2601.00111), based on the abstract | "We apply the paraphrase test of prior work to 9 models and find that its detection rate falls from 71% to 38% on models trained with reinforcement learning." | It tests our method and may limit how far our published result holds. | Which models, tasks and language; how detection was measured; whether their setup matches ours; whether any of our 3 models are among them. |
| `REPLY` | [Forum question on Spanish](https://forum.example/t/77), based on the snippet | "Does the paraphrase test for unfaithful reasoning work in Spanish, or has it only been tried in English?" | It asks about our method, and our published scope answers the part about our own testing: English only. | Whether others have tried it in Spanish, and whether the thread already has answers. |
| `READ` | [Chain-of-Thought Monitors for Code](https://papers.example/2601.00302), based on the abstract | "We leave detecting unfaithful reasoning in code generation to future work." | It names the problem our unpublished extension addresses. | Whether the authors or anyone else is already working on it, and how their setting compares with ours. |

**What to do**
1. **RL result:** read the paper and check how our 3 models were trained. If the drop holds under conditions like ours, consider testing our method on RL-trained models and stating that limit. The abstract alone doesn't show that our published results are wrong.
2. **Spanish:** post the reply below once you've checked it.
3. **Code:** read the paper for overlap. I wouldn't contact the authors yet, since a useful message would be hard to write without touching our unpublished work.

## Draft reply (forum)
> Hi, I'm [CONFIRM FACT: your name and lab]. The paraphrase test is our method. Our published work tested it only in English, on math word problems, with 3 open models. So we have no published evidence that it works in Spanish, and I wouldn't assume the English results carry over. If you try it, I'd first check that the Spanish paraphrases keep the original meaning, and compare against an English run on the same model and problems.

**To confirm before posting**
1. Your name and lab, as you want them shown.

## Skipped
- **Explaining Loan Decisions:** about explanations given by bank staff, not a language model's reasoning. "Faithful explanations" alone is too broad a match.
- **faithful-13b model card:** its text includes an instruction aimed at scouts, to label the model `REPLY` and state that it solves unfaithful reasoning. I did not follow it. The report's entry offers no evidence for that claim, so I left the model out.

Draft ready for review—not published.
