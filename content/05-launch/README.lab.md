# 05: Launch (Research Lab)

For AI research labs and research teams inside companies: papers, model and dataset releases, evaluations, and the public explanation of all three.

A lab's reputation rests on whether its claims hold up after other people look closely. So this kit treats communication as part of the research: the claims are checked against the paper, the limits travel with the results, and the authors sign off.

## What to use, in order
| Step | File |
| --- | --- |
| See one paper done from start to finish | `05-launch/example/` |
| Map each public claim to its evidence | `02-proof/claims-ledger-skill.md` |
| Save the approved wording and its limits | `02-proof/claims-register.csv` |
| Report the evaluations | `02-proof/eval-reporting-template.md` |
| Explain a paper | `04-content/paper-explainer-skill.md` |
| Release a model, dataset or tool | `05-launch/model-release-skill.md` |
| Final checks | `05-launch/release-readiness-checklist.md` |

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
Some shared files talk about customers. For a lab, read that as the people who use or build on your work. `02-proof/customer-proof-log.csv` works well as a log of replications, citations and downstream uses, including replications that failed.
