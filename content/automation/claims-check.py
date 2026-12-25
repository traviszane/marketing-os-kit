#!/usr/bin/env python3
"""Claims check: a test suite for marketing copy.

Every number and superlative in a draft must trace to an approved, unexpired row in the claims
register, and the conditions that make the claim true must be in the draft too.

Deterministic: text matching only. No AI calls, no network. Standard library only (Python 3.9+).
It can tell you a number is unsupported. It can't tell you a sentence is true. A person still approves.

Usage (from the repo root):
  python automation/claims-check.py                      # checks every .md file in drafts/
  python automation/claims-check.py path/to/post.md
  python automation/claims-check.py --register-only      # just looks for incomplete or expired claims
"""

from __future__ import annotations

import argparse
import csv
import os
import re
import sys
from datetime import date, timedelta
from pathlib import Path

COLUMNS = ["id", "status", "claim", "conditions", "must_say", "evidence", "owner", "checked_on", "expires_on"]
STATUSES = ("draft", "approved", "retired")
WARN_DAYS = 14

UNITS = [  # (normalized unit, pattern). Longest first, so "tokens/s" is never read as something shorter.
    ("tok/s", r"(?:tokens?|tok)(?:\s*/\s*s(?:ec(?:ond)?)?|\s+per\s+second)"),
    ("rps", r"(?:requests?\s*(?:/\s*s(?:ec(?:ond)?)?|per\s+second)|rps|qps)"),
    ("points", r"(?:percentage[ -])?points?|pp"),
    ("%", r"%|percent"),
    ("x", r"[x×]|times"),
    ("us", r"[µμ]s|microseconds?"),
    ("ms", r"ms|milliseconds?"),
    ("s", r"s|secs?|seconds?"),
    ("min", r"min|mins|minutes?"),
    ("h", r"h|hrs?|hours?"),
    ("gb", r"gi?b|gigabytes?"),
    ("tb", r"ti?b|terabytes?"),
]
SCALE = {"k": 1e3, "thousand": 1e3, "m": 1e6, "million": 1e6, "b": 1e9, "bn": 1e9, "billion": 1e9}
NUMBER = r"\d+(?:,\d{3})*(?:\.\d+)?"
QUANTITY = re.compile(
    rf"(?<![\w.,/])(?P<money>[$€£]\s?)?(?P<n>{NUMBER})(?:\s?(?P<scale>thousand|million|billion|bn|[kmb])(?![a-z]))?"
    rf"(?:[\s-]?(?P<unit>{'|'.join(f'(?:{p})' for _, p in UNITS)})(?![a-z0-9]))?", re.I)
SUPERLATIVE = re.compile(
    r"\b(fastest|cheapest|best[- ]in[- ]class|state[- ]of[- ]the[- ]art|sota|industry[- ]leading|world[- ]class|"
    r"world'?s (?:first|best|most)|first[- ]ever|the only|most (?:accurate|advanced|powerful|efficient|reliable)|"
    r"unmatched|unrivall?ed|guaranteed?s?|zero[- ]downtime|infinitely|"
    r"(?:an? )?orders? of magnitude|(?:twice|double|triple|half) (?:as|the)\b)", re.I)
WAIVER = re.compile(r"<!--\s*claims-ok:\s*(.*?)\s*-->")


def quantities(text: str) -> list[tuple[str, str]]:
    """(as written, normalized) for every number that carries a performance unit or a currency.
    Bare numbers are ignored: they're mostly versions, dates and list items."""
    out = []
    for m in QUANTITY.finditer(text):
        if not m["money"] and not m["unit"]:
            continue
        value = float(m["n"].replace(",", "")) * SCALE.get((m["scale"] or "").lower(), 1)
        unit = next((name for name, p in UNITS if re.fullmatch(p, m["unit"], re.I)), "") if m["unit"] else ""
        out.append((m[0].strip(), f"{(m['money'] or '').strip()}{value:.10g} {unit}".strip()))
    return out


def squash(text: str) -> str:
    return re.sub(r"[\s\-‐-–*_`]+", " ", text).lower().strip()


def visible(text: str) -> list[str]:
    """The draft's lines with code, front matter, comments and link targets blanked, so line numbers still match."""
    text = text.replace("\r\n", "\n")
    blank = lambda m: re.sub(r"[^\n]", " ", m[0])  # noqa: E731
    text = re.sub(r"\A---\n.*?\n---\n", blank, text, flags=re.S)
    text = re.sub(r"^( {0,3})(```+|~~~+).*?(?:^ {0,3}\2[`~]*\s*$|\Z)", blank, text, flags=re.S | re.M)
    text = re.sub(r"<!--.*?-->", blank, text, flags=re.S)
    text = re.sub(r"`[^`\n]+`", blank, text)
    text = re.sub(r"(?<=\])\([^)\n]*\)|https?://\S+", blank, text)
    return text.split("\n")


def read_register(path: Path) -> tuple[list[dict], list[tuple[int, str, str]]]:
    """Rows, and problems as (line, level, message)."""
    with path.open(encoding="utf-8-sig", newline="") as fh:
        reader = csv.DictReader(fh)
        missing = [c for c in COLUMNS if c not in (reader.fieldnames or [])]
        if missing:
            return [], [(1, "error", f"missing column(s): {', '.join(missing)}")]
        rows = [{**{c: (r.get(c) or "").strip() for c in COLUMNS}, "line": reader.line_num} for r in reader]
    problems, seen = [], set()
    today = date.today()
    for r in rows:
        name, r["expired"] = r["id"] or "(no id)", False
        if not r["id"] or r["id"] in seen:
            problems.append((r["line"], "error", f"{name}: every claim needs its own id"))
        seen.add(r["id"])
        if r["status"] not in STATUSES:
            problems.append((r["line"], "error", f"{name}: status must be one of {', '.join(STATUSES)}"))
        if r["status"] != "approved":
            continue
        for c in ("claim", "evidence", "owner", "checked_on", "expires_on"):
            if not r[c]:
                problems.append((r["line"], "error", f"{name}: approved, but {c} is empty"))
        for c in ("checked_on", "expires_on"):
            if r[c]:
                try:
                    r[c + "_date"] = date.fromisoformat(r[c])
                except ValueError:
                    problems.append((r["line"], "error", f"{name}: {c} must look like 2026-01-31"))
        ends = r.get("expires_on_date")
        # A claim with no readable expiry date can't be shown to be current, so it doesn't count as current.
        r["expired"] = ends is None or ends < today
        if ends and ends < today:
            problems.append((r["line"], "error", f"{name}: expired on {ends}. Check it again, then update both dates"))
        elif ends and ends <= today + timedelta(days=WARN_DAYS):
            problems.append((r["line"], "warning", f"{name}: expires on {ends}"))
    return rows, problems


def check_draft(text: str, rows: list[dict]) -> list[tuple[int, str, str]]:
    raw, lines = text.replace("\r\n", "\n").split("\n"), visible(text)
    whole = squash("\n".join(lines))
    for r in rows:
        r["numbers"] = {n for _, n in quantities(f"{r['claim']} ; {r['conditions']}")}
        r["unsaid"] = [c.strip() for c in r["must_say"].split(";") if c.strip() and squash(c) not in whole]
    problems, reported = [], set()

    def judge(line: int, written: str, rows_with: list[dict]) -> None:
        usable = [r for r in rows_with if r["status"] == "approved"]
        current = [r for r in usable if not r["expired"]]
        if any(not r["unsaid"] for r in current):
            return
        if current:
            r = min(current, key=lambda r: len(r["unsaid"]))
            message = f'"{written}" uses claim {r["id"]} without its condition(s): {"; ".join(r["unsaid"])}'
        elif usable:
            message = f'"{written}" relies on claim {usable[0]["id"]}, which has expired'
        elif rows_with:
            message = f'"{written}" matches claim {rows_with[0]["id"]}, which is {rows_with[0]["status"] or "not approved"}'
        else:
            message = f'"{written}" is not in the claims register'
        if message not in reported:
            reported.add(message)
            problems.append((line, "error", message))

    for n, line in enumerate(lines, 1):
        waiver = WAIVER.search(raw[n - 1])
        if waiver:
            level, why = ("notice", f"skipped by hand: {waiver[1]}") if waiver[1] else ("error", "claims-ok needs a reason")
            problems.append((n, level, why))
            if waiver[1]:
                continue
        if "CONFIRM FACT" in raw[n - 1]:
            problems.append((n, "error", "[CONFIRM FACT] still needs an answer"))
        for written, normal in quantities(line):
            judge(n, written, [r for r in rows if normal in r["numbers"]])
        for m in SUPERLATIVE.finditer(line):
            judge(n, m[0], [r for r in rows if squash(m[0]) in squash(r["claim"])])
    return problems


def annotation(text: str, prop: bool = False) -> str:
    """Escape for GitHub's ::error:: lines, so a draft can't inject workflow commands."""
    text = text.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")
    return text.replace(":", "%3A").replace(",", "%2C") if prop else text


def main() -> int:
    ap = argparse.ArgumentParser(description="Check drafts against the claims register")
    ap.add_argument("paths", nargs="*", help="Markdown files or folders (default: drafts/)")
    ap.add_argument("--register", default="02-proof/claims-register.csv")
    ap.add_argument("--register-only", action="store_true", help="Check the register and no drafts")
    args = ap.parse_args()

    register = Path(args.register)
    if not register.is_file():
        sys.exit(f"error: no claims register at {register}")
    rows, problems = read_register(register)
    found = [(register, *p) for p in problems]

    files: list[Path] = []
    if not args.register_only:
        for p in map(Path, args.paths or ["drafts"]):
            if p.is_dir():
                files += sorted(f for f in p.rglob("*.md") if f.name != "README.md")
            elif p.is_file():
                files.append(p)
            elif args.paths:
                sys.exit(f"error: {p} not found")
        for f in files:
            found += [(f, *p) for p in check_draft(f.read_text(encoding="utf-8"), rows)]

    in_actions = os.environ.get("GITHUB_ACTIONS") == "true"
    for path, line, level, message in found:
        print(f"{path}:{line}: {level}: {message}")
        if in_actions:
            print(f"::{level} file={annotation(str(path), True)},line={line}::{annotation(message)}")
    errors = sum(1 for f in found if f[2] == "error")
    approved = sum(1 for r in rows if r["status"] == "approved")
    print(f"{'FAIL' if errors else 'PASS'}: {errors} problem(s) in {len(files)} draft(s), checked against {approved} approved claim(s)")
    return 1 if errors else 0


if __name__ == "__main__":
    raise SystemExit(main())
