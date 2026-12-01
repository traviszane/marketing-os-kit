# 06 — Trend Radar

A small, boring, reliable pipeline: **feeds in → scored draft digest out → you decide.**

| File | Job |
| --- | --- |
| `config.example.yaml` | Your feeds, topics, keyword weights, and exclusions. Copy to `config.yaml`. |
| `collector.py` | Fetches feeds, keeps the last N days, dedupes by URL. Writes `digests/items.json`. |
| `classifier.py` | Scores items with keyword rules you can read. Writes `digests/YYYY-MM-DD-draft.md`. |
| `requirements.txt` | One dependency: PyYAML. |

## Why keyword rules instead of an LLM?
Because you can debug them. When an item shows up, the digest tells you exactly which keywords put it there. If the radar is noisy, you change a weight in YAML—not a prompt.

Use AI *after* you approve items: paste the ones you keep into your AI tool with `03-content-engine/idea-to-draft-skill.md`.

## Run it
```bash
pip install -r 06-trend-radar/requirements.txt
python 06-trend-radar/collector.py
python 06-trend-radar/classifier.py
```
To run it weekly in GitHub Actions, see `builder-kit/README.md`.
