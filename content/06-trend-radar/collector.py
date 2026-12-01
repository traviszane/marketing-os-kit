#!/usr/bin/env python3
"""Trend Radar collector.

Fetches RSS/Atom feeds listed in config.yaml, keeps items from the last N days,
deduplicates them, and writes <RADAR_OUTPUT_DIR>/items.json.

Deterministic plumbing only: no AI calls, no publishing.
Run from the repo root:  python 06-trend-radar/collector.py
"""

from __future__ import annotations

import hashlib
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

import yaml

HERE = Path(__file__).resolve().parent
ATOM = "{http://www.w3.org/2005/Atom}"


def load_dotenv(path: Path = Path(".env")) -> None:
    """Minimal .env loader so the kit has no extra dependency. Existing env vars win."""
    if not path.exists():
        return
    for line in path.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


def load_config() -> dict:
    for name in ("config.yaml", "config.example.yaml"):
        path = HERE / name
        if path.exists():
            if name.endswith("example.yaml"):
                print("note: using config.example.yaml; copy it to config.yaml and edit.", file=sys.stderr)
            return yaml.safe_load(path.read_text(encoding="utf-8")) or {}
    sys.exit("error: no config.yaml found next to collector.py")


def parse_date(raw: str | None) -> datetime | None:
    if not raw:
        return None
    raw = raw.strip()
    try:
        dt = parsedate_to_datetime(raw)  # RSS (RFC 822)
    except (TypeError, ValueError):
        try:
            dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))  # Atom (ISO 8601)
        except ValueError:
            return None
    return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)


def strip_html(text: str | None) -> str:
    text = re.sub(r"<[^>]+>", " ", text or "")
    return re.sub(r"\s+", " ", text).strip()


def text_of(el: ET.Element | None, *paths: str) -> str | None:
    if el is None:
        return None
    for p in paths:
        found = el.find(p)
        if found is not None and (found.text or "").strip():
            return found.text
    return None


def parse_feed(xml_bytes: bytes, source: str) -> list[dict]:
    root = ET.fromstring(xml_bytes)
    items: list[dict] = []
    # RSS 2.0
    for it in root.iter("item"):
        items.append({
            "source": source,
            "title": strip_html(text_of(it, "title")),
            "url": (text_of(it, "link") or "").strip(),
            "summary": strip_html(text_of(it, "description"))[:600],
            "published": parse_date(text_of(it, "pubDate")),
        })
    # Atom
    for entry in root.iter(f"{ATOM}entry"):
        # Elements without children are falsy, so compare to None explicitly.
        link = entry.find(f"{ATOM}link[@rel='alternate']")
        if link is None:
            link = entry.find(f"{ATOM}link")
        items.append({
            "source": source,
            "title": strip_html(text_of(entry, f"{ATOM}title")),
            "url": (link.get("href") if link is not None else "") or "",
            "summary": strip_html(text_of(entry, f"{ATOM}summary", f"{ATOM}content"))[:600],
            "published": parse_date(text_of(entry, f"{ATOM}updated", f"{ATOM}published")),
        })
    return items


def fetch(url: str, user_agent: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": user_agent})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def item_key(item: dict) -> str:
    basis = item["url"] or item["title"].lower()
    return hashlib.sha1(basis.encode("utf-8")).hexdigest()[:16]


def main() -> int:
    load_dotenv()
    cfg = load_config()
    lookback = int(os.environ.get("RADAR_LOOKBACK_DAYS", "7"))
    user_agent = os.environ.get("RADAR_USER_AGENT", "marketing-os-trend-radar/1.0")
    out_dir = Path(os.environ.get("RADAR_OUTPUT_DIR", "digests"))
    cutoff = datetime.now(timezone.utc) - timedelta(days=lookback)

    seen: dict[str, dict] = {}
    failures = 0
    for feed in cfg.get("feeds", []):
        name, url = feed.get("name", feed.get("url")), feed.get("url")
        try:
            parsed = parse_feed(fetch(url, user_agent), name)
        except Exception as exc:  # one bad feed should not sink the run
            failures += 1
            print(f"warn: {name}: {exc}", file=sys.stderr)
            continue
        kept = 0
        for item in parsed:
            if not item["title"]:
                continue
            if item["published"] and item["published"] < cutoff:
                continue
            key = item_key(item)
            if key not in seen:
                seen[key] = item
                kept += 1
        print(f"{name}: {kept} new item(s)")

    items = sorted(
        seen.values(),
        key=lambda i: (i["published"] or datetime.min.replace(tzinfo=timezone.utc), i["title"]),
        reverse=True,
    )
    for i in items:
        i["published"] = i["published"].isoformat() if i["published"] else None

    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / "items.json"
    out_path.write_text(json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"wrote {len(items)} item(s) to {out_path} ({failures} feed error(s))")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
