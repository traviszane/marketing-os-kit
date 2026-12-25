# 08 — AI Infra Kit

For companies selling to people who build with AI: inference, training, vector and data infrastructure, orchestration, evaluation, observability, developer tools.

Your buyers check claims. They rerun your benchmark, read the docs before the homepage, and ask in public when a number looks off. So this kit spends its effort on claims that hold up and a first run that works, more than on clever copy.

## What's here
| File | Use it when |
| --- | --- |
| `benchmark-claim-skill.md` | You have a performance or cost number and want to publish it. Run this **before** writing anything. |
| `benchmark-card-template.md` | You run a benchmark. Fill it in the same day, while you still know the settings. |
| `technical-launch-skill.md` | You're announcing a release to engineers. |
| `quickstart-review-skill.md` | Before every launch, and whenever signups don't reach a first successful call. |
| `technical-comparison-template.md` | Buyers keep asking how you differ from a competitor, or from building it themselves. |
| `hugging-face-playbook.md` | You want developers to find you through the models they run. |
| `hugging-face-audit-skill.md` | You need a ranked list of what to fix on your Hugging Face pages. The Builder Kit also has a script that collects the facts weekly. |
| `example/` | You want to see the whole thing done once, from messy changelog to finished post. Start here. |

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
