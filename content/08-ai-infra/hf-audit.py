#!/usr/bin/env python3
"""Hugging Face presence audit.

Checks an organization's public Hugging Face pages the way a developer meets them: can they
find the repository, understand it, run it, and get an answer? Optionally shows who publishes
models tagged with your library.

Public API only. No token, no AI calls, no changes to your account. Standard library only (Python 3.9+).

Usage (from the repo root):
  python 08-ai-infra/hf-audit.py your-org --domain yourdomain.com
  python 08-ai-infra/hf-audit.py your-org --domain yourdomain.com --library your-library-tag --out digests/hf-audit.md
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from urllib.parse import quote, urlencode

HF = "https://huggingface.co"
MAX_BYTES = 5_000_000
NAME = re.compile(r"^[A-Za-z0-9][\w.-]{0,95}$")
STALE_DAYS = 365
MIN_CARD_WORDS = 150


def get(path: str) -> bytes:
    req = urllib.request.Request(HF + path, headers={"User-Agent": "marketing-os-hf-audit/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        body = resp.read(MAX_BYTES + 1)
    if len(body) > MAX_BYTES:
        raise ValueError("response too large")
    return body


def get_json(path: str):
    return json.loads(get(path))


def safe(text: object) -> str:
    """Hub text is third-party input. Escape it so it renders as plain text in an issue."""
    text = re.sub(r"\s+", " ", str(text)).strip()
    return re.sub(r"([\\`*_{}\[\]()<>#!|~])", r"\\\1", text).replace("@", "@\u200b")


def age_days(iso: str | None) -> int | None:
    if not iso:
        return None
    return (datetime.now(timezone.utc) - datetime.fromisoformat(iso.replace("Z", "+00:00"))).days


def card_body(card: str) -> str:
    return re.sub(r"\A---\s*\n.*?\n---\s*\n", "", card, flags=re.S)


def card_gaps(kind: str, meta: dict, card: str, domain: str) -> list[str]:
    """What a developer would miss on this page. Pure, so it can be tested without a network."""
    data = meta.get("cardData") or {}
    tags = meta.get("tags") or []
    body = card_body(card)
    gaps = []
    if len(body.split()) < MIN_CARD_WORDS:
        gaps.append("no card" if not body.strip() else f"thin card ({len(body.split())} words)")
    if not data.get("license") and not any(t.startswith("license:") for t in tags):
        gaps.append("no license")
    if kind == "models":
        if not meta.get("pipeline_tag"):
            gaps.append("no task tag, so task filters miss it")
        if not meta.get("library_name"):
            gaps.append("no library tag")
    if "```" not in body:
        gaps.append("no code to copy")
    if not re.search(r"\b(limitations?|out[- ]of[- ]scope|known issues|not intended|not suitable)\b", body, re.I):
        gaps.append("no limitations")
    if domain and domain.lower() not in body.lower():
        gaps.append(f"no link to {domain}")
    return gaps


def unanswered(discussions: list[dict]) -> list[dict]:
    """Open threads where nobody has replied. The opening post counts as one comment.
    The Hub's "owner is participating" field is not used: it stays false when staff reply from personal accounts."""
    return [d for d in discussions if d.get("status") == "open" and (d.get("numComments") or 0) <= 1]


def audit_repo(kind: str, repo: str, domain: str) -> dict:
    prefix = "" if kind == "models" else "datasets/"
    meta = get_json(f"/api/{kind}/{quote(repo)}")
    try:
        card = get(f"/{prefix}{quote(repo)}/raw/main/README.md").decode("utf-8", errors="replace")
    except urllib.error.HTTPError as exc:
        if exc.code != 404:
            raise  # gated or unavailable: report it as unchecked, not as "no card"
        card = ""
    threads = None
    try:
        threads = unanswered(get_json(f"/api/{kind}/{quote(repo)}/discussions?status=open").get("discussions", []))
    except urllib.error.HTTPError:
        pass  # discussions can be turned off
    return {"kind": kind, "repo": repo, "url": f"{HF}/{prefix}{quote(repo)}", "downloads": meta.get("downloads") or 0,
            "likes": meta.get("likes") or 0, "age": age_days(meta.get("lastModified")),
            "gaps": card_gaps(kind, meta, card, domain), "threads": threads}


def library_section(library: str, org: str) -> list[str]:
    rows = get_json("/api/models?" + urlencode({"filter": library, "sort": "downloads", "direction": -1, "limit": 20}))
    lines = ["", f"## Who publishes for `{library}`", ""]
    if not rows:
        return lines + [f"No models carry the tag `{library}`. Check the spelling. If it's right, nobody can find compatible models by filtering for you yet."]
    others = [r for r in rows if not r["id"].lower().startswith(org.lower() + "/")]
    lines += [f"Of the {len(rows)} most-downloaded models with this tag, {len(others)} are published by someone else.", "",
              "| Model | Downloads (30 days) | Likes |", "| --- | --- | --- |"]
    lines += [f"| [{safe(r['id'])}]({HF}/{quote(r['id'])}) | {r.get('downloads', 0):,} | {r.get('likes', 0):,} |" for r in rows[:10]]
    return lines


def main() -> int:
    ap = argparse.ArgumentParser(description="Hugging Face presence audit")
    ap.add_argument("org", nargs="?", default=os.environ.get("HF_ORG"), help="Organization name (or set HF_ORG)")
    ap.add_argument("--domain", default=os.environ.get("HF_DOMAIN", ""), help="Your site, to check that cards link to it")
    ap.add_argument("--library", default=os.environ.get("HF_LIBRARY", ""), help="Your library's tag on the Hub")
    ap.add_argument("--max", type=int, default=15, help="Repositories of each kind to check, most downloaded first")
    ap.add_argument("--out", help="Write the Markdown report to this file")
    args = ap.parse_args()
    if not args.org or not NAME.match(args.org):
        ap.error("pass a Hugging Face organization name, e.g. your-org")
    if args.library and not NAME.match(args.library):
        ap.error("--library should be a single tag, e.g. your-library")

    org, checks = args.org, []
    try:
        overview = get_json(f"/api/organizations/{quote(org)}/overview")
    except urllib.error.HTTPError as exc:
        sys.exit(f"error: no public organization called {org!r} (HTTP {exc.code})")

    jobs = []
    for kind in ("models", "datasets"):
        rows = get_json(f"/api/{kind}?" + urlencode({"author": org, "sort": "downloads", "direction": -1, "limit": args.max}))
        jobs += [(kind, r["id"]) for r in rows]
    spaces = get_json("/api/spaces?" + urlencode({"author": org, "limit": 100}))
    try:
        get(f"/api/spaces/{quote(org)}/README")  # the profile page is a Space that listings leave out
        profile = True
    except urllib.error.HTTPError:
        profile = False
    demos = [s for s in spaces if s["id"].lower() != f"{org}/readme".lower()]

    def run(job):
        try:
            return audit_repo(*job, args.domain)
        except Exception as exc:  # one broken repository should not stop the audit
            return {"repo": job[1], "error": f"{type(exc).__name__}: {exc}"}

    with ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(run, jobs))
    repos = [r for r in results if "error" not in r]
    broken = [r for r in results if "error" in r]
    if jobs and not repos:
        sys.exit(f"error: none of {len(jobs)} repositories could be read. First problem: {broken[0]['error']}")

    def check(status: str, label: str, detail: str = "") -> None:
        checks.append((status, f"- **[{status}]** {label}" + (f" — {detail}" if detail else "")))

    check("PASS" if profile else "WARN", "Organization profile page",
          "" if profile else "Add an organization card: say what you do, who it's for and where to start")
    check("PASS" if overview.get("isVerified") else "INFO", "Verified organization" if overview.get("isVerified") else "Organization isn't verified")
    check("PASS" if demos else "WARN", "Public demo (Space)", f"{len(demos)} found" if demos else "Nothing to try in the browser")
    if not jobs:
        check("FAIL", "No public models or datasets", "Nothing here for a developer to find or run")
    else:
        for label, text in (("Every checked repository has a license", "no license"), ("Every checked repository has a real card", "card"),
                            ("Every checked card has code to copy", "no code"), ("Every checked card states its limits", "no limitations")):
            bad = [r for r in repos if any(text in g for g in r["gaps"])]
            serious = text in ("no license", "card")
            check("PASS" if not bad else "FAIL" if serious else "WARN", label, f"{len(bad)} of {len(repos)} don't" if bad else "")
        waiting = [t for r in repos for t in r["threads"] or []]
        old = [t for t in waiting if (age_days(t.get("createdAt")) or 0) > 14]
        check("PASS" if not waiting else "FAIL" if old else "WARN", "Open discussions have a reply",
              f"{len(waiting)} with no reply from anyone, {len(old)} older than 14 days" if waiting else "")
        stale = [r for r in repos if (r["age"] or 0) > STALE_DAYS]
        if stale:
            check("INFO", f"{len(stale)} of {len(repos)} not updated in a year", "Fine if finished. Say so on the card")

    count = {s: sum(1 for c in checks if c[0] == s) for s in ("PASS", "WARN", "FAIL", "INFO")}
    lines = [f"# Hugging Face audit: {safe(org)} — {datetime.now(timezone.utc).date()}", "",
             f"**{count['PASS']} pass · {count['WARN']} warn · {count['FAIL']} fail · {count['INFO']} info**", "",
             f"{overview.get('numModels', 0):,} models · {overview.get('numDatasets', 0):,} datasets · {overview.get('numSpaces', 0):,} Spaces · "
             f"{overview.get('numFollowers', 0):,} followers. Checked the {len(repos)} most-downloaded models and datasets (up to {args.max} of each).", "",
             "> Automated checks of what's on the page. It can't tell whether a card is accurate or a model is good.", "",
             "## Organization", "", *[c[1] for c in checks]]
    if repos:
        lines += ["", "## Fix these first", "", "Most-downloaded first, because that's where people are.", "",
                  "| Repository | Downloads (30 days) | Missing | No reply |", "| --- | --- | --- | --- |"]
        for r in sorted(repos, key=lambda r: -r["downloads"]):
            if r["gaps"] or r["threads"]:
                lines.append(f"| [{safe(r['repo'])}]({r['url']}) | {r['downloads']:,} | {safe('; '.join(r['gaps'])) or 'nothing'} | "
                             f"{'off' if r['threads'] is None else len(r['threads'])} |")
        threads = sorted(((t, r) for r in repos for t in r["threads"] or []), key=lambda p: p[0].get("createdAt") or "", reverse=True)
        if threads:
            lines += ["", "## Newest discussions with no reply", ""]
            lines += [f"- {safe(t.get('title'))} ({safe(r['repo'])}, {(t.get('createdAt') or '')[:10]}): <{r['url']}/discussions/{int(t['num'])}>" for t, r in threads[:10]]
    if broken:
        lines += ["", "## Couldn't check", "", *[f"- {safe(r['repo'])}: {safe(r['error'])}" for r in broken]]
    if args.library:
        lines += library_section(args.library, org)
    lines += ["", "Next: run the Hugging Face audit skill on this report to turn it into a plan.", ""]

    report = "\n".join(lines)
    if args.out:
        os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(report[:60_000])
        print(f"wrote {args.out}")
    else:
        print(report)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
