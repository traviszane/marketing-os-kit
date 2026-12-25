# 2. Claims Ledger (fictional)

Produced with `claims-ledger-skill.md`, then checked by an author.

| Claim | Evidence | Scope | Verdict | Wording that fits |
| --- | --- | --- | --- | --- |
| "Solved hallucinated citations" | Table 2 | One model, 1,000 English questions | `TOO STRONG` | 11.2% of answers still had an unsupported citation. "Reduced," not "solved." |
| "Cuts hallucinations by 39%" | Table 2 | Same | `TOO STRONG` | The math is right: (18.4 − 11.2) ÷ 18.4 = 39%. But it measures unsupported citations, not all hallucinations. "Answers with an unsupported citation fell from 18.4% to 11.2%." |
| "Without hurting accuracy" | Table 2 | Same | `TOO STRONG` | The interval runs from −4.7 to +3.3 points, so a real drop is possible. "We didn't detect a change in accuracy, but can't rule out a drop of up to about 5 points." |
| "State of the art" | None | None | `NO EVIDENCE FOUND` | Compared only with standard generation. Cut. |
| "Understand their sources" | None | None | `NO EVIDENCE FOUND` | The paper tests whether passages support sentences. Say that. |

## Must travel with the headline
- One 7-billion-parameter model, English questions about encyclopedia articles.
- Generation took 1.4 times as long.

## Questions for the authors
- Will you release the checker or the human judgments?
- How often did the two judges disagree?
