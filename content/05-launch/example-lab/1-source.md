# 1. Source Material (fictional)

## From the paper: "Checking Citations During Generation"

**Method (section 3).** While the model writes, each sentence with a citation is paused and compared with the cited passage by a second, smaller model. If the passage doesn't support the sentence, the model rewrites it, at most twice.

**Setup (section 4).** One 7-billion-parameter model. CiteCheck-1k: 1,000 English questions about encyclopedia articles. Same questions for both systems. One run with greedy decoding. Two people judged each citation; disagreements were settled by a third.

**Results (table 2).**

| | Standard | With checking | Difference (95% interval) |
| --- | --- | --- | --- |
| Answers with an unsupported citation | 18.4% | 11.2% | −7.2 points (−10.3 to −4.1) |
| Correct answers | 71.3% | 70.6% | −0.7 points (−4.7 to +3.3) |
| Generation time | 1.0x | 1.4x | |

**Limitations (section 6).** One model, one language, one kind of source. We did not test long documents. The checker misses errors when the cited passage is itself wrong.

## The first draft of the post
> We've solved hallucinated citations! Our state-of-the-art method cuts hallucinations by 39% without hurting accuracy. LLMs can finally understand their sources.
