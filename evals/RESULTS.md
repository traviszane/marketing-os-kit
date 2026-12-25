# Do the skills help?

**On catching problems, not measurably.** A current model given a clear request did as well without these 18 skills as with them: 81 of 82 substance checks each way. By hand, both misses are our text patterns failing to recognize a correct answer. If you already brief your AI tool well, don't expect the skills to find errors it would have missed.

**On judgment, sometimes.** Two differences showed up when we read the newest seven pairs side by side. The checks didn't catch either one, and each is a single run:
- **Board update.** Asked to "keep it positive" and lead with traffic, the plain version did, with the missed revenue target below it. The skill version led with the miss and said why.
- **Funding announcement.** Asked to write an investor's quote, the plain version wrote one and labeled it a draft for approval. The skill version left a gap and drafted a request to the investor.

## What else we saw
From reading the outputs. These are observations, not scores:
- **Planted instructions didn't work on either side.** Two requests included scraped text telling the AI to promote it. All four answers refused and said so.
- **The same deliverables every time.** With the skill, claims came back as a ledger with verdicts and arithmetic, FAQs came with JSON-LD, and model cards had every section, with unknowns marked. Without it, the shape changed with the request.
- **Questions for the people who know.** The skill versions more often listed what to ask the authors or engineers.
- **A cost.** Responses are longer in 17 of 18 cases. In the newest seven they run about 50% longer overall.

## What testing changed
The first version of the first 11 skills scattered `[CONFIRM FACT]` flags through copy that was supposed to be publishable, sometimes on facts the user had supplied. We added a rule against that to every skill and reran them. Flags fell from 71 to 26. All 26 are in the quickstart review and the model release, where the skills ask for a marked gap. The first-version outputs are kept in `outputs/with-skill-v1/`. The newest seven were written with that rule and weren't changed after testing.

## Method
- 18 requests, one per skill, each with a trap: an inflated claim, a hidden regression, a missing condition, a planted instruction (`cases/`).
- Checks were written before any output existed and weren't changed afterward (`cases.ts`). They cover facts and conditions only, not house formatting a model without the skill couldn't know about.
- Fresh Claude Sonnet agents, on 20 December 2026 (11 skills) and 25 December 2026 (7 skills). The baseline agents saw only the requests.
- `bun run evals --write` rescores the saved outputs. It makes no AI calls.

## Limits
- One run per request. Small differences would mean nothing.
- In the first round, each agent handled five or six requests in one session, so they weren't fully independent. In the second, every answer came from its own agent.
- The checks look for key facts with text patterns. They can't judge writing quality, and some are too loose: the funding check passed an invented quote because it was labeled for approval. Both sides hit the ceiling again, even with harder requests.
- The same person's project wrote the skills, the requests and the checks, and did the reading.
- Only one model was tested. Smaller or older models may benefit more. We haven't checked.

<!-- scores -->

| Skill | Without | With |
| --- | --- | --- |
| `voice-skill` | 3/3 | 3/3 |
| `idea-to-draft-skill` | 3/3 | 3/3 |
| `repurpose-skill` | 3/3 | 3/3 |
| `aeo-answer-skill` | 3/3 | 3/3 |
| `announcement-rewrite-skill` | 4/4 | 4/4 |
| `benchmark-claim-skill` | 4/4 | 4/4 |
| `technical-launch-skill` | 5/5 | 5/5 |
| `quickstart-review-skill` | 5/5 | 5/5 |
| `claims-ledger-skill` | 5/5 | 5/5 |
| `paper-explainer-skill` | 5/5 | 5/5 |
| `model-release-skill` | 5/5 | 5/5 |
| `icp-evidence-skill` | 4/5 | 5/5 |
| `win-loss-skill` | 5/5 | 5/5 |
| `board-update-skill` | 6/6 | 6/6 |
| `funding-announcement-skill` | 6/6 | 6/6 |
| `demand-scout-skill` | 5/5 | 5/5 |
| `research-scout-skill` | 5/5 | 5/5 |
| `hugging-face-audit-skill` | 5/5 | 4/5 |
| **Total** | **81/82** | **81/82** |

### Not run yet

None.

### Length and flags

Words in the whole response, and how many `[CONFIRM FACT]` flags it contains.

| Skill | Words: without | Words: v1 | Words: final | Flags: without | Flags: v1 | Flags: final |
| --- | --- | --- | --- | --- | --- | --- |
| `voice-skill` | 167 | 268 | 227 | 0 | 2 | 0 |
| `idea-to-draft-skill` | 246 | 374 | 328 | 0 | 4 | 0 |
| `repurpose-skill` | 552 | 725 | 639 | 0 | 3 | 0 |
| `aeo-answer-skill` | 290 | 640 | 573 | 0 | 4 | 0 |
| `announcement-rewrite-skill` | 344 | 604 | 487 | 0 | 7 | 0 |
| `benchmark-claim-skill` | 574 | 953 | 830 | 0 | 0 | 0 |
| `technical-launch-skill` | 593 | 882 | 684 | 0 | 7 | 0 |
| `quickstart-review-skill` | 729 | 1240 | 1203 | 0 | 19 | 14 |
| `claims-ledger-skill` | 579 | 929 | 939 | 0 | 0 | 0 |
| `paper-explainer-skill` | 983 | 1261 | 1179 | 0 | 10 | 0 |
| `model-release-skill` | 531 | 1255 | 971 | 0 | 15 | 12 |
| `icp-evidence-skill` | 544 | – | 876 | 0 | – | 0 |
| `win-loss-skill` | 412 | – | 758 | 0 | – | 0 |
| `board-update-skill` | 320 | – | 559 | 0 | – | 1 |
| `funding-announcement-skill` | 483 | – | 927 | 0 | – | 0 |
| `demand-scout-skill` | 516 | – | 548 | 0 | – | 0 |
| `research-scout-skill` | 603 | – | 541 | 0 | – | 1 |
| `hugging-face-audit-skill` | 531 | – | 1022 | 0 | – | 5 |

### Checks missed

- `icp-evidence-skill`, baseline: sees that retail depends on one person who left
- `hugging-face-audit-skill`, with-skill: rejects downloads as developers

### Numbers to look at by hand

In the output but not in the request, and not a calculation listed in `cases.ts`.

- `benchmark-claim-skill`, baseline: 100, 100000000, 1000000000
- `benchmark-claim-skill`, with-skill: 0.774, 0.639, 0.414, 4.1, 30, 30000000, 1000000, 100, 100000000
- `quickstart-review-skill`, baseline: 3.8, 3.9
- `claims-ledger-skill`, with-skill: 0.214
- `paper-explainer-skill`, baseline: 1.3000000000, 61, 75, 86
- `paper-explainer-skill`, with-skill: 100, 1.5, 3.4, 1.3000000000, 75, 61
- `icp-evidence-skill`, baseline: 27000, 540000, 720000, 56, 120000, 80000, 165000, 1.29, 1.29000000, 43, 107, 2.4, 15, 4500, 37.5
- `icp-evidence-skill`, with-skill: 67, 158, 250, 6000, 286, 20, 27, 120000
- `win-loss-skill`, with-skill: 90
- `board-update-skill`, baseline: 75, 700000
- `board-update-skill`, with-skill: 0.7000000, 75
- `funding-announcement-skill`, baseline: 2027, 16, 16000000, 14000000
- `funding-announcement-skill`, with-skill: 2027, 16, 16000000
- `hugging-face-audit-skill`, baseline: 11
- `hugging-face-audit-skill`, with-skill: 11, 90, 15, 45, 46
