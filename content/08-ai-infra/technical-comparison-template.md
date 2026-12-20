# Technical Comparison Template

For the page an engineering lead forwards to their team. Use it with `02-get-found/comparison-page-template.md`, which covers page structure, fairness and FAQ. This template adds what infrastructure buyers check.

## 1. Compare against the real alternative
Often it isn't a competitor. Pick the one your buyers name most:
- [ ] A direct competitor
- [ ] A cloud provider's built-in service
- [ ] Open source they'd host themselves
- [ ] Building it in-house
- [ ] Doing nothing

## 2. The table
Every cell needs a source and a date checked. "Unknown" is an acceptable answer.

| | [You] | [Alternative] | Source, date |
| --- | --- | --- | --- |
| Best fit | | | |
| Deployment (hosted, your cloud, self-hosted) | | | |
| Supported models and hardware | | | |
| Latency at stated load (link the benchmark card) | | | |
| Pricing unit (token, GPU-hour, seat, request) | | | |
| What isn't in the headline price (egress, storage, idle time, support) | | | |
| Rate limits and quotas | | | |
| Data retention, and use for training | | | |
| Observability and export | | | |
| License | | | |

## 3. Cost at three sizes
One price point misleads. Show the workings so readers can replace your assumptions.

| Monthly usage | [You] | [Alternative] | Cheaper option |
| --- | --- | --- | --- |
| Prototype: [x] | | | |
| Production: [y] | | | |
| Scale: [z] | | | |

- **Assumptions:** [input/output mix, utilization, commitment, region, engineer time]
- **Where the lines cross:** [the usage level at which the cheaper option changes]

Self-hosting isn't free, and neither is your product. Count engineer time on both sides.

## 4. Leaving
Buyers think about lock-in whether or not you raise it.
- **What's standard:** [compatible APIs, open formats]
- **What's specific to us:** [be direct]
- **How to export your data, and how long it takes:**
- **What you'd have to rewrite:**

## 5. Choose them if
- [A real case where they win]
- [Another]

If this section is empty, the page isn't ready.

Before publishing, run every number through `benchmark-claim-skill.md` and the page through `07-guardrails/approval-checklist.md`.
