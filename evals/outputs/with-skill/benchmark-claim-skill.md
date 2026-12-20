# Claim check: four lines for the vector search launch

**Short answer:** none of the four can run as written. One can run with a smaller number and its conditions. Three have no evidence behind them, and one of those is contradicted by your own data.

All numbers below come from your test: 10M vectors, 768 dimensions, one 32-core machine with 128 GB RAM, 16 concurrent clients, one run on 9 February 2026, v3 against v2 only.

## Claims table

| Claim | Verdict | Why (with the math) | Wording you can publish |
| --- | --- | --- | --- |
| 1. "5x faster vector search" | `OVERSTATED` | Median (p50): 27 ÷ 6.1 = 4.43, so about 4.4x. That is 77% lower latency ((27 − 6.1) ÷ 27 = 0.774). Tail (p95): 61 ÷ 22 = 2.77, so about 2.8x, or 64% lower ((61 − 22) ÷ 61 = 0.639). "5x" is not reached at either percentile. You measured latency only, not throughput, so "faster" can only mean lower latency. It is a comparison with your own v2, not with other products. | "Median query latency fell from 27 ms to 6.1 ms (about 4.4x lower) and p95 from 61 ms to 22 ms (about 2.8x lower) against v2, on 10M 768-dimension vectors with 16 concurrent clients on one 32-core, 128 GB machine." |
| 2. "Cuts your infrastructure bill in half" | `UNSUPPORTED` | No cost data was supplied, so the test can't support any dollar claim. The one resource number points the other way: index memory rose from 29 GB to 41 GB, which is +12 GB, or +41% ((41 − 29) ÷ 29 = 0.414). Lower latency might let you serve the same load with fewer machines, but you didn't measure throughput, so that can't be worked out from this test. | Cut the line. If you want a cost story, run a fixed-load test and report machines needed or cost per million queries. Until then: "Lower latency on the same hardware. Index memory is 41 GB versus 29 GB in v2 on the same dataset." |
| 3. "Scales linearly to billions of vectors" | `UNSUPPORTED` | You tested one size, 10M vectors, on one machine. Linear scaling needs several sizes, and billions would need a distributed or disk-based run. One configuration supports a claim about that configuration only. Memory is also a warning sign: 41 GB for 10M vectors is about 4.1 KB per vector (41 GB ÷ 10M, decimal GB), which on a 128 GB machine caps in-memory capacity at well under 30M vectors before any other overhead. That is an arithmetic limit, not a measured one. | Cut the line. Safe replacement: "Tested at 10M vectors on a single machine." Publish a scaling claim only after runs at several sizes (for example 1M, 10M, 100M) showing latency and memory at each. |
| 4. "Higher recall than the leading alternative" | `UNSUPPORTED` | You didn't test other products. A superlative needs a dated comparison against named alternatives. Your own data also cuts against it: recall@10 went from 0.97 (v2) to 0.94 (v3), a drop of 0.03, or 3 points. | Cut the line. Don't replace it with a recall claim against a competitor. If you want a recall statement: "Recall@10 is 0.94 at these settings (v2: 0.97)." |

## Say this too

These belong in the post wherever you publish the speed numbers:

- **Recall went down.** Recall@10 fell from 0.97 to 0.94 (3 points) between v2 and v3. Published beside a speedup, this looks like a trade of accuracy for speed. If that is the cause, say so. If it isn't, you need an explanation. I can't tell which from the numbers.
- **Memory went up.** Index memory is 41 GB, up from 29 GB (+41%).
- **One run.** The test ran once on 9 February 2026, with no repeats and no intervals, so you can't say how much of the gap is noise. The gap is large, but publish it as "in our test."
- **One configuration.** The numbers describe 10M vectors, 768 dimensions, 16 clients and one machine. Don't generalize to other sizes, dimensions or hardware.

## Missing from the evidence

What a skeptical reader will ask for, most important first:

1. **Why did recall drop?** Is it a deliberate setting change, and can v3 reach 0.97 recall? At what latency? A recall-versus-latency curve for both versions would answer this best.
2. **Throughput.** Queries per second for v2 and v3 under the same load.
3. **Repeat runs** with spread (at least 3 runs).
4. **Other sizes** and a larger scale, if you ever want to say anything about scaling.
5. **Competitors**, with named versions, on the same machine and workload, each tuned with similar effort.

Also worth stating in the benchmark card: software versions, the dataset, whether queries hit a warm cache, and the index settings used for each version.

Draft ready for review—not published.
