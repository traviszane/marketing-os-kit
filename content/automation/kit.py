#!/usr/bin/env python3
"""One place to set up and check the kit.

  python automation/kit.py setup      copy example configs into place and install the AI skills
  python automation/kit.py doctor     check that everything is ready, offline
  python automation/kit.py doctor --online    also check that each trend radar feed answers

Setup never overwrites a config you've edited. Nothing is sent anywhere. Python 3.9+.
"""

from __future__ import annotations

import argparse
import importlib.util
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
AUTO = ROOT / "automation"
COPIES = [  # (example, real file, what it's for)
    (AUTO / "trend-radar/config.example.yaml", AUTO / "trend-radar/config.yaml", "trend radar feeds and topics"),
    (AUTO / "scout/scout.example.yaml", AUTO / "scout/scout.yaml", "daily scout topics"),
    (ROOT / ".env.example", ROOT / ".env", "local settings"),
]
WORKSHEETS = ["01-foundation/positioning-worksheet.md", "01-foundation/voice-guide.md"]


def rel(path: Path) -> str:
    return path.relative_to(ROOT).as_posix()


def skill_folders() -> list[Path]:
    return sorted(p.parent for p in ROOT.glob("0*/*-skill/SKILL.md"))


def setup() -> int:
    for example, real, _ in COPIES:
        if not example.exists():
            continue
        if real.exists():
            print(f"kept     {rel(real)} (already there)")
        else:
            shutil.copyfile(example, real)
            print(f"created  {rel(real)}")
    (ROOT / "drafts").mkdir(exist_ok=True)
    for folder in skill_folders():
        shutil.copytree(folder, ROOT / ".claude/skills" / folder.name, dirs_exist_ok=True)
    if skill_folders():
        print(f"installed {len(skill_folders())} skills in .claude/skills")
    print("\nNext: fill in 01-foundation/positioning-worksheet.md, then run: python automation/kit.py doctor")
    return 0


def doctor(online: bool) -> int:
    results: list[tuple[str, str]] = []
    add = lambda level, text: results.append((level, text))  # noqa: E731

    add("PASS" if sys.version_info >= (3, 9) else "FAIL", f"Python {sys.version_info.major}.{sys.version_info.minor} (needs 3.9 or newer)")
    absent = [name for name in ("yaml", "defusedxml") if importlib.util.find_spec(name) is None]
    add("FAIL" if absent else "PASS",
        "Python packages missing. Run: python -m pip install -r automation/requirements.txt" if absent else "Python packages installed")

    for name in WORKSHEETS:
        path = ROOT / name
        blanks = len(re.findall(r"\[[^\]\n]{3,}\](?!\()", path.read_text(encoding="utf-8"))) if path.exists() else None
        add("FAIL" if blanks is None else "WARN" if blanks else "PASS",
            f"{name} is missing" if blanks is None else f"{name}: {blanks} blank(s) to fill in" if blanks else f"{name} is filled in")

    feeds = []
    for example, real, what in COPIES[:2]:
        if not example.exists():
            continue
        if not real.exists():
            add("WARN", f"{rel(real)} not created yet, so the example is used. Run: python automation/kit.py setup")
        elif real.read_bytes() == example.read_bytes():
            add("WARN", f"{rel(real)} is still the example. Add your own {what}")
        if absent:
            continue
        import yaml
        path = real if real.exists() else example
        try:
            cfg = yaml.safe_load(path.read_text(encoding="utf-8"))
            if not isinstance(cfg, dict) or not isinstance(cfg.get("topics"), list) or not cfg["topics"]:
                raise ValueError("needs a list called topics")
            words = "keywords" if "trend-radar" in rel(path) else "phrases"
            for t in cfg["topics"]:
                if not isinstance(t, dict) or not t.get("name") or not isinstance(t.get(words), list):
                    raise ValueError(f"every topic needs a name and a list called {words}")
            feeds += cfg.get("feeds") or []
            add("PASS", f"{rel(path)} is valid")
        except (yaml.YAMLError, ValueError) as exc:
            add("FAIL", f"{rel(path)}: {' '.join(str(exc).split())}")

    register = ROOT / "02-proof/claims-register.csv"
    if register.exists():
        run = subprocess.run([sys.executable, str(AUTO / "claims-check.py"), "--register-only", "--register", str(register)],
                             capture_output=True, text=True, cwd=ROOT)
        add("PASS" if run.returncode == 0 else "FAIL", "Claims register: " + (run.stdout or run.stderr).strip().splitlines()[-1])

    workflows = sorted((ROOT / ".github/workflows").glob("*.yml"))
    add("PASS" if workflows else "FAIL", f"{len(workflows)} GitHub workflow(s) in .github/workflows" if workflows else
        "No .github/workflows folder. It's hidden in Finder, so it may have been left behind when you copied the kit")

    if (ROOT / ".git").exists():
        tracked = subprocess.run(["git", "ls-files", "--error-unmatch", ".env"], capture_output=True, cwd=ROOT).returncode == 0
        add("FAIL" if tracked else "PASS", ".env is committed. Remove it with: git rm --cached .env" if tracked else ".env isn't committed")
    else:
        add("WARN", "Not a git repository yet. Scheduled workflows need the kit in a GitHub repo")

    if skill_folders():
        stale = [f.name for f in skill_folders()
                 if not (ROOT / ".claude/skills" / f.name / "SKILL.md").exists()
                 or (ROOT / ".claude/skills" / f.name / "SKILL.md").read_bytes() != (f / "SKILL.md").read_bytes()]
        add("WARN" if stale else "PASS", f"{len(stale)} skill(s) not installed or out of date. Run: python automation/kit.py setup"
            if stale else f"{len(skill_folders())} skills installed for Claude Code")

    if online and feeds:
        sys.path.insert(0, str(AUTO / "trend-radar"))
        from collector import fetch, parse_feed
        for f in feeds:
            try:
                count = len(parse_feed(fetch(f["url"], "marketing-os-trend-radar/1.0"), f.get("name", "")))
                add("PASS" if count else "WARN", f"Feed {f.get('name')}: {count} item(s)")
            except Exception as exc:  # report every feed, not only the first bad one
                add("FAIL", f"Feed {f.get('name')}: {exc}")

    for level, text in results:
        print(f"[{level}] {text}")
    fails, warns = (sum(1 for r in results if r[0] == x) for x in ("FAIL", "WARN"))
    print(f"\n{'NOT READY' if fails else 'READY'}: {fails} to fix, {warns} to look at")
    return 1 if fails else 0


def main() -> int:
    ap = argparse.ArgumentParser(description="Set up and check the kit")
    ap.add_argument("command", choices=["setup", "doctor"])
    ap.add_argument("--online", action="store_true", help="With doctor: also fetch each feed")
    args = ap.parse_args()
    return setup() if args.command == "setup" else doctor(args.online)


if __name__ == "__main__":
    raise SystemExit(main())
