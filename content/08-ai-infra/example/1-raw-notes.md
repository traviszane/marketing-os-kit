# 1. Raw Notes (fictional)

## Changelog, v2.4.0
- add prefix cache: reuse computed prompt state (KV) across requests that start with the same tokens
- off by default. enable with `prefix_cache.enabled: true`
- `prefix_cache.max_gpu_fraction`, default 0.20
- BREAKING: metric `ttft_ms` renamed to `ttft_seconds` (and it's in seconds now)
- upgrade: `pip install -U tidewell==2.4.0`

## Benchmark, run by Ines on 2026-03-04
Brook-8B, FP16, 1x H100 80 GB. 32 concurrent requests, 5,000 requests after warm-up, one run. Each request: 2,000-token shared system prompt + 200-token user message, 128 output tokens. Cache hit rate 94%.

| Time to first token | v2.3 | v2.4, cache on |
| --- | --- | --- |
| p50, shared prompt | 412 ms | 148 ms |
| p95, shared prompt | 1,180 ms | 530 ms |
| p50, no shared prompt | 412 ms | 419 ms |

Didn't test multi-GPU or other models.

## Slack
> **Sales:** this is HUGE. can we say 3x faster? one customer said it felt like 10x. also pretty sure we're the cheapest now
>
> **Ines:** it only helps if your prompts start the same way. agents and RAG templates yes, one-off prompts no
>
> **Support:** pls mention the metrics rename, it WILL break dashboards
