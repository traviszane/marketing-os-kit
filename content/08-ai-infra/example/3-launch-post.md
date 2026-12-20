# 3. Launch Post (fictional)

## Tidewell 2.4: stop recomputing the same system prompt

If your app sends the same long instructions with every request, your GPU has been processing them from scratch every time. Tidewell 2.4 can keep that work and reuse it. In our test with a 2,000-token shared prompt, median time to first token fell from 412 ms to 148 ms.

### How it works
Before a model writes its first word, it has to process the whole prompt. When two requests start with the same tokens, the result for that part is identical. Prefix caching stores it in GPU memory, so the next request starts from where the prompts diverge.

That's why it helps agents and retrieval templates, which repeat long instructions. It does nothing for prompts that each start differently.

### Results

| Time to first token | v2.3 | v2.4, cache on | Change |
| --- | --- | --- | --- |
| p50, shared prompt | 412 ms | 148 ms | 64% lower |
| p95, shared prompt | 1,180 ms | 530 ms | 55% lower |
| p50, no shared prompt | 412 ms | 419 ms | no gain |

*Brook-8B at FP16 on one H100 80 GB. 32 concurrent requests, 5,000 measured after warm-up, 2,000 shared + 200 unique input tokens, 128 output tokens, 94% cache hit rate. One run, 4 March 2026. We haven't tested multi-GPU setups or other models yet.*

### When to leave it off
- Your prompts rarely start the same way.
- You're already close to your GPU memory limit. The cache uses up to 20% by default; change it with `prefix_cache.max_gpu_fraction`.

### Try it
```bash
pip install -U tidewell==2.4.0
```
```yaml
prefix_cache:
  enabled: true
```
It's off by default, so upgrading alone won't change how requests are served.

### Before you upgrade: one breaking change
The metric `ttft_ms` is now `ttft_seconds`, and its value is in seconds. Dashboards and alerts that use the old name will stop updating, so change them at the same time.

---

## Social post
Sending the same 2,000-token system prompt with every request? Tidewell 2.4 can process it once and reuse it.

Median time to first token in our test: 412 ms → 148 ms (Brook-8B, one H100, 94% cache hit rate).

If your prompts all start differently, you won't see a gain. Full setup and the case where it doesn't help are in the post.

---

## Changelog entry
**2.4.0**
- **Added:** prefix caching for requests that share a prompt prefix. Off by default (`prefix_cache.enabled`).
- **Added:** `prefix_cache.max_gpu_fraction`, default 0.20.
- **Breaking:** `ttft_ms` renamed to `ttft_seconds`. The unit is now seconds.
