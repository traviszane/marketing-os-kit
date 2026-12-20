# Claim check: four lines, one test

**Short answer:** none of the four can run as written. One can run with changes ("5x faster"), and it should say "about 4.4x lower median latency" instead. The other three have no evidence behind them, and your own numbers point against two of them.

**Evidence used:** one run, 9 February 2026. 10M vectors, 768 dimensions, one 32-core machine with 128 GB RAM, 16 concurrent clients. Comparison is v3 against v2 of your own product. No other products were tested. No benchmark card was supplied, so software versions, hardware model, query counts and cache state are unknown.

## The arithmetic

| Measure | v2 | v3 | Calculation | Result |
| --- | --- | --- | --- | --- |
| p50 latency | 27 ms | 6.1 ms | 27 ÷ 6.1 = 4.43 | about 4.4x as fast; (27 − 6.1) ÷ 27 = 77.4%, so about 77% lower |
| p95 latency | 61 ms | 22 ms | 61 ÷ 22 = 2.77 | about 2.8x as fast; (61 − 22) ÷ 61 = 63.9%, so about 64% lower |
| recall@10 | 0.97 | 0.94 | 0.94 − 0.97 | down 0.03 (3 points) |
| index memory | 29 GB | 41 GB | (41 − 29) ÷ 29 = 0.414 | up 12 GB, about 41% more |

## Verdicts

| Claim | Verdict | Why (with the math) | Wording you can publish |
| --- | --- | --- | --- |
| 1. "5x faster vector search" | `OVERSTATED` | Best case is p50: 27 ÷ 6.1 = 4.43x, so "5x" rounds up in your favor. At p95 it is 2.77x. You measured latency only, with 16 clients, so "faster" cannot be read as throughput (queries per second). No throughput number was supplied. It is a v3-vs-v2 comparison, so it says nothing about other products. | "In our test, v3 cut median search latency from 27 ms to 6.1 ms (about 4.4x lower) compared with v2. 95th-percentile latency fell from 61 ms to 22 ms (about 2.8x). Test: 10M vectors, 768 dimensions, 32-core machine with 128 GB RAM, 16 concurrent clients, 9 February 2026." |
| 2. "Cuts your infrastructure bill in half" | `UNSUPPORTED` | No cost data was supplied. Index memory went up 41% (29 GB to 41 GB), which would raise the memory part of a bill. Lower latency might let you serve the same load on fewer machines, but no throughput or capacity test shows that. Don't estimate. | Cut the line. If you want a cost claim, run a test that holds a target latency and recall fixed, measure queries per second per machine for v2 and v3, then price the machines needed for the same load. |
| 3. "Scales linearly to billions of vectors" | `UNSUPPORTED` | You tested one size, 10M vectors, on one machine. A line needs several points, and "billions" is about 100x beyond the only point tested. One configuration supports a claim about that configuration only. | Cut the line. Safe replacement: "Tested at 10M vectors on a single 32-core machine." If you want a scaling claim, test at least 3 sizes (for example 10M, 100M, 1B) and publish latency and memory at each. |
| 4. "Higher recall than the leading alternative" | `UNSUPPORTED` | No other product was tested, and "leading" is not a named, dated competitor. Also, v3 recall (0.94) is lower than your own v2 (0.97). The opposite of the claim is closer to your evidence. | Cut the line. The honest recall statement is: "recall@10 is 0.94, down from 0.97 in v2." |

## Say this too

These must appear in the post if you publish the latency number.

- **Recall dropped.** recall@10 fell from 0.97 to 0.94. The speedup was not free, or at least it was not measured at equal recall. A reader will assume the speed came from approximate settings, so say whether it did.
- **Memory rose.** The index uses 12 GB more (29 GB to 41 GB, about 41%). It is 41 of the machine's 128 GB, about 32% (41 ÷ 128 = 0.32).
- **Tail latency improved less than the median.** p95 is 2.8x, p50 is 4.4x. Quote both, not just the better one.
- **Single run, one date.** No repeat runs, so no sense of run-to-run variation.
- **Comparison is to your own v2 only.** Do not write anything that implies a comparison with other products.

## Missing from the evidence

A skeptical engineer will ask for these.

- Throughput (queries per second) at each concurrency level, since "faster" is ambiguous.
- Recall and latency at **equal** recall. Compare v2 and v3 at the same recall, or show the full recall-versus-latency curve.
- Number of queries, repeat runs, and spread (min, max or standard deviation).
- Index build time and update or insert cost.
- Hardware model, software versions, dataset name, query distribution, filtering used, cache state (cold or warm), vector precision.
- Whether v2 was tuned with the same effort as v3.
- Any workload where v3 is slower.
- For a cost claim: price per machine or per hour, and the machine count needed for a fixed load.

If you want a version of line 4 that you can publish, you will need to test named competitors, on the same hardware, at the same recall target, with current versions, and date the result.

Questions for you: Was the latency gain obtained with different index or search settings than v2 (which would explain the recall drop)? Do you have a throughput measurement from the same run?

Draft ready for review—not published.
