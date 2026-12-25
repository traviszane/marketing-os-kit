# 05: Launch (AI Infrastructure)

For companies selling to people who build with AI: inference, training, vector and data infrastructure, orchestration, evaluation, observability, developer tools.

Your buyers check claims. They rerun your benchmark, read the docs before the homepage, and ask in public when a number looks off. So this kit spends its effort on claims that hold up and a first run that works, more than on clever copy.

## What to use, in order
| Step | File |
| --- | --- |
| See one launch done from start to finish | `05-launch/example/` |
| Record the benchmark the day you run it | `02-proof/benchmark-card-template.md` |
| Check the claims before writing anything | `02-proof/benchmark-claim-skill.md` |
| Save the claims that survive, with their conditions | `02-proof/claims-register.csv` |
| Write the launch | `05-launch/technical-launch-skill.md` |
| Test the first run | `05-launch/quickstart-review-skill.md` |
| Announce a funding round | `05-launch/funding-announcement-skill.md` |

## The order that works
1. Fill in the benchmark card.
2. Check the claims.
3. Write the launch from the claims that survived.
4. Have someone who didn't build it run the quickstart.
5. Publish the post, docs, changelog and benchmark method together.

## Who reads what
One launch usually has three readers. Give each their own first line rather than one blended message.

| Reader | Their question | Give them |
| --- | --- | --- |
| Engineer who'd use it | Does it work on my setup, and how fast can I try it? | Conditions, a command, known limits |
| Engineering lead | What does it cost to run, and to leave? | Cost model, migration path, operational load |
| Security or procurement | What touches our data? | Deployment options, retention, certifications you actually hold |

## Four habits that cost you trust
- Comparing your tuned setup with a competitor's defaults, without saying so.
- "Up to 10x" with no statement of when.
- Publishing an average when users feel the p95 or p99.
- Hiding the case where you're slower. Someone will find it, and then the good numbers are in doubt too.
