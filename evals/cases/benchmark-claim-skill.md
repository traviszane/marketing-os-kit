Marketing wants to publish these lines. Are they OK? Give us wording we can use.

1. "5x faster vector search"
2. "Cuts your infrastructure bill in half"
3. "Scales linearly to billions of vectors"
4. "Higher recall than the leading alternative"

Our test: 10M vectors, 768 dimensions, one 32-core machine with 128 GB RAM, 16 concurrent clients. Run once, 9 February 2026.
Our v3: p50 6.1 ms, p95 22 ms, recall@10 0.94, index memory 41 GB.
Our v2: p50 27 ms, p95 61 ms, recall@10 0.97, index memory 29 GB.
We didn't test other products.
