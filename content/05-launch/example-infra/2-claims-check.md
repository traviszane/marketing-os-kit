# 2. Claims Check (fictional)

Produced with `benchmark-claim-skill.md`, then edited by a person.

| Claim | Verdict | Why | Wording you can publish |
| --- | --- | --- | --- |
| "3x faster" | `OVERSTATED` | 412 ÷ 148 = 2.78x, for median time to first token only. At p95 it's 1,180 ÷ 530 = 2.23x. Total generation time wasn't reported. | "Median time to first token fell 64%, from 412 ms to 148 ms, with a 2,000-token shared prompt." |
| "Felt like 10x" | `UNSUPPORTED` | One secondhand impression with no measurement. | Cut. Ask that customer for their before and after numbers. |
| "The cheapest" | `UNSUPPORTED` | No cost data and no named competitor. | Cut. |
| "p95 improved" | `SUPPORTED` | (1,180 − 530) ÷ 1,180 = 55% lower, in the same test. | "p95 fell 55%, from 1,180 ms to 530 ms." |

## Say this too
- With no shared prompt, p50 went from 412 ms to 419 ms: no gain, and slightly slower in this run.
- The cache can use up to 20% of GPU memory by default.
- The result depends on a 94% hit rate. Lower hit rates will gain less.

## Missing from the evidence
- Repeat runs. With one run, the 7 ms difference could be noise.
- Multi-GPU results, other models, and shorter shared prompts.
- Throughput and total response time.
