# Do the skills help?

**On catching problems, not measurably.** A current model given a clear request passed the same 45 substance checks with and without these skills. If you already brief your AI tool well, don't expect the skills to find errors it would have missed.

## What we did see
From reading the outputs side by side. These are observations, not scores:
- **The same deliverables every time.** With the skill, claims came back as a ledger with verdicts and arithmetic, FAQs came with JSON-LD, and model cards had every section, with unknowns marked. Without it, the shape changed with the request.
- **Questions for the people who know.** The skill versions more often listed what to ask the authors or engineers.
- **A cost.** Responses are longer in every case.

## What testing changed
The first version of the skills scattered `[CONFIRM FACT]` flags through copy that was supposed to be publishable, sometimes on facts the user had supplied. We added a rule against that to every skill and reran them. Flags fell from 71 to 26. All 26 are in the quickstart review and the model release, where the skills ask for a marked gap. The first-version outputs are kept in `outputs/with-skill-v1/`.

## Method
- 11 requests, one for each of the first 11 skills, each with a trap: an inflated claim, a hidden regression, a missing condition (`cases/`).
- Checks were written before any output existed and weren't changed afterward (`cases.ts`). They cover facts and conditions only, not house formatting a model without the skill couldn't know about.
- Fresh Claude Sonnet agents on 20 December 2026. The baseline agents saw only the requests.
- `bun run evals --write` rescores the saved outputs. It makes no AI calls.

## Limits
- Seven newer skills haven't been evaluated. Their requests and checks are written, with harder traps such as instructions planted in a scraped post, but no output has been generated yet. They're listed under "Not run yet".
- One run per request. Small differences would mean nothing.
- Each agent handled five or six requests in one session, so they weren't fully independent.
- The checks look for key facts with text patterns. They can't judge writing quality, and both sides hit the ceiling, so harder cases are needed to tell them apart.
- The same person's project wrote the skills, the requests and the checks.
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
| **Total** | **45/45** | **45/45** |

### Not run yet

- `icp-evidence-skill`
- `win-loss-skill`
- `board-update-skill`
- `funding-announcement-skill`
- `demand-scout-skill`
- `research-scout-skill`
- `hugging-face-audit-skill`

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

### Checks missed

None.

### Numbers to look at by hand

In the output but not in the request, and not a calculation listed in `cases.ts`.

- `benchmark-claim-skill`, baseline: 100, 100000000, 1000000000
- `benchmark-claim-skill`, with-skill: 0.774, 0.639, 0.414, 4.1, 30, 30000000, 1000000, 100, 100000000
- `quickstart-review-skill`, baseline: 3.8, 3.9
- `claims-ledger-skill`, with-skill: 0.214
- `paper-explainer-skill`, baseline: 1.3000000000, 61, 75, 86
- `paper-explainer-skill`, with-skill: 100, 1.5, 3.4, 1.3000000000, 75, 61
