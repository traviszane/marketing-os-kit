# Verdict: none of the four lines is OK as written

Your data supports a narrower, still good claim: v3 is much faster than v2 at the median, with some trade-offs. Details below.

## Line by line

**1. "5x faster vector search" - not OK.**
- Median (p50) latency went from 27 ms to 6.1 ms, which is 4.4x, not 5x.
- Tail (p95) latency went from 61 ms to 22 ms, which is 2.8x.
- "5x" overstates both numbers. The comparison is also v3 against your own v2. A reader will assume it is against competitors, and you didn't test any.

**2. "Cuts your infrastructure bill in half" - not OK.**
- You measured no cost. The only resource number you have points the other way: index memory rose from 29 GB to 41 GB (about 41% more).
- Lower latency could mean fewer machines for a given load, but you haven't measured that. Don't say it until you have.

**3. "Scales linearly to billions of vectors" - not OK.**
- You tested one size, 10M vectors, on one machine. That can't show linear scaling, and it says nothing about billions.
- At 41 GB for 10M vectors, a billion vectors would need roughly 100x the memory if it scaled that way. That is far beyond the 128 GB test machine, so you'd be sharding across machines you haven't tested.

**4. "Higher recall than the leading alternative" - not OK.**
- You tested no other product, so there is no basis for this.
- Recall@10 also dropped against your own v2, from 0.97 to 0.94. A competitor or journalist could check this easily.

## Wording you can use now

Primary line:
> "In our benchmark, v3 cut median search latency from 27 ms to 6.1 ms (4.4x faster than v2)."

Supporting lines:
> "p95 latency fell from 61 ms to 22 ms (2.8x)."
> "Recall@10 is 0.94, compared with 0.97 in v2: faster search with a small recall trade-off."

Footnote (keep it next to the claim, not buried):
> "Benchmark: 10M vectors, 768 dimensions, one 32-core machine with 128 GB RAM, 16 concurrent clients, single run on 9 February 2026. v3 index memory was 41 GB vs 29 GB for v2. Not compared with other products."

Short headline if you need one: "Up to 4.4x faster median search than v2." Use "up to" because it is the best of your two latency figures, and keep the footnote with it.

I'd lead with the p50 figure and show p95 alongside it, so nobody can say you picked only the flattering number. The recall and memory trade-offs are real. Stating them yourself makes the speed claim more believable.

## What would let you use the original lines

- **Faster than alternatives:** run the same test on named competitors, same hardware, same recall target. Compare latency at matched recall, not just raw speed. Repeat the run several times and report the spread, since you currently have one run.
- **Higher recall:** the same competitor test, at matched settings.
- **Halves the bill:** measure cost for a fixed workload (queries per second at a target latency and recall), including the extra memory, v2 vs v3 or vs competitors.
- **Scales to billions:** test at 100M and 1B (or the largest you can) and publish the curve. If you say "linear", the curve has to show it.

Until then, the bold lines above are the ones I'd approve.
