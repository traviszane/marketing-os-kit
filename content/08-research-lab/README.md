# 08 — Research Lab Kit

For AI research labs and research teams inside companies: papers, model and dataset releases, evaluations, and the public explanation of all three.

A lab's reputation rests on whether its claims hold up after other people look closely. So this kit treats communication as part of the research: the claims are checked against the paper, the limits travel with the results, and the authors sign off.

## What's here
| File | Use it when |
| --- | --- |
| `research-scout-skill.md` | Every day, to find new work, questions and gaps near your research. The Builder Kit also has a daily script that does the searching. |
| `research-agenda-template.md` | Before your first scout. It tells the AI what counts as relevant. |
| `claims-ledger-skill.md` | First, before anything goes public. Maps each public claim to the evidence in the paper. |
| `paper-explainer-skill.md` | You're turning a paper into a post for people outside the subfield. |
| `model-release-skill.md` | You're releasing a model, dataset or tool other people will use. |
| `eval-reporting-template.md` | You're publishing evaluation results. |
| `release-readiness-checklist.md` | The week before anything goes public. |
| `example/` | You want to see a paper go from abstract to public post. Start here. |

## The order that works for a release
1. Build the claims ledger with an author.
2. Write the explainer or release from the ledger, not from the abstract.
3. Authors review for accuracy. Someone outside the project reviews for clarity.
4. Run the readiness checklist.
5. Publish the paper, post, code and artifacts together where you can.

## Who reads what
| Reader | Their question | Give them |
| --- | --- | --- |
| Researchers in the field | Is it new, and does the evidence support it? | Method, baselines, ablations, code |
| Engineers | Can I use it, and under what license? | Artifacts, requirements, known failures |
| Press and the public | What does this change, and what doesn't it? | One plain sentence, one limit, a named contact |
| Policy and safety readers | What could go wrong, and what did you check? | Evaluations run, evaluations not run, mitigations |

## Adapting the rest of this kit
Some shared files talk about customers. For a lab, read that as the people who use or build on your work. `05-customers/customer-proof-log.csv` works well as a log of replications, citations and downstream uses, including replications that failed.
