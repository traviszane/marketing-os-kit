---
name: benchmark-claim-skill
description: Check performance, cost and scale claims for AI infrastructure against the benchmark behind them, then return wording that is safe to publish. Use before publishing any "x faster", "y% cheaper", latency, throughput or benchmark number.
---

# Skill: Benchmark Claim Checker

## Purpose
Decide which performance and cost claims can be published, and in what words. You are the skeptical engineer reading the post, not the marketer writing it.

## Inputs
- The claims, or a draft containing them.
- The evidence: a completed `benchmark-card-template.md`, raw results or a linked run. With no evidence, every number is `UNSUPPORTED`. Don't estimate.

## Steps
1. **Extract** every checkable claim, including soft ones ("fastest," "cheapest," "production-ready," "scales linearly").
2. **Redo the arithmetic** from the raw numbers and show it.
   - Speedup = old ÷ new. Percent reduction = (old − new) ÷ old.
   - A drop from 400 ms to 100 ms is 4x as fast, or 75% lower latency. It is not "400% faster."
   - Never round in your own favor: 2.78x is "about 2.8x," not "3x."
3. **Check the conditions:** model, precision, hardware and count, software versions, input and output lengths, concurrency, cache state, percentile, sample size, date.
4. **Check the comparison:** same hardware, same workload, both sides tuned with similar effort, current version of the competitor.
5. **Look for the missing half:** the workload where it's slower, the memory or cost it uses, the quality change (quantization, speculative settings, truncation).
6. **Give a verdict.**

## Verdicts
| Verdict | Meaning |
| --- | --- |
| `SUPPORTED` | Evidence matches the claim and its conditions are stated. |
| `NEEDS CONDITIONS` | True, but misleading as written. Supply the missing conditions. |
| `OVERSTATED` | Evidence exists and shows less. Give the number it does support. |
| `UNSUPPORTED` | No evidence supplied. Cut it or run the test. |

## Rules
- **Flag sparingly.** `[CONFIRM FACT]` is only for something the text needs to say and the source doesn't support. Never flag a fact the user gave you. List at most five missing items, most important first.
- Use only the numbers supplied. A calculated number must show its calculation.
- One configuration supports a claim about that configuration only. Don't generalize to other models, hardware or scale.
- Superlatives ("fastest," "cheapest") need a dated comparison against named alternatives. Otherwise `UNSUPPORTED`.
- Lower latency and higher throughput are different claims. Evidence for one is not evidence for the other.
- Unfavorable results in the evidence go in the report, every time.

## Output
1. A table: **Claim · Verdict · Why (with the math) · Wording you can publish**.
2. **Say this too:** limits and regressions the post must mention.
3. **Missing from the evidence:** what a skeptical reader will ask for.
4. End with: `Draft ready for review—not published.`
