#!/usr/bin/env python3
"""Plan check: does the growth plan's arithmetic work?

Reads growth-plan.csv and tests the target against pipeline, timing and sales capacity.
Uses only your numbers. No industry benchmarks, no AI calls, no network. Standard library only (Python 3.9+).

Usage (from the repo root):
  python automation/plan-check.py
  python automation/plan-check.py path/to/growth-plan.csv --out digests/plan-check.md
"""

from __future__ import annotations

import argparse
import csv
import math
import sys
from pathlib import Path

INPUTS = ["days_in_period", "new_arr_target", "average_deal", "win_rate", "lead_to_opportunity", "sales_cycle_days",
          "open_pipeline", "planned_leads", "ramped_reps", "deals_per_rep", "sales_marketing_cost", "gross_margin"]
RATES = {"win_rate", "lead_to_opportunity", "gross_margin"}
MAY_BE_ZERO = {"open_pipeline", "planned_leads", "sales_cycle_days", "sales_marketing_cost", "ramped_reps", "deals_per_rep"}
# Assumptions where a higher number makes the plan easier. For the sales cycle, lower is easier.
EASIER_WHEN_HIGHER = ["win_rate", "lead_to_opportunity", "average_deal", "deals_per_rep"]


def number(raw: str, name: str) -> float | None:
    raw = (raw or "").strip().replace(",", "").lstrip("$€£")
    if not raw:
        return None
    try:
        value = float(raw[:-1]) / 100 if raw.endswith("%") else float(raw)
    except ValueError:
        sys.exit(f"error: {name}: {raw!r} is not a number")
    if not math.isfinite(value) or value < 0 or (value == 0 and name not in MAY_BE_ZERO):
        sys.exit(f"error: {name} must be {'zero or more' if name in MAY_BE_ZERO else 'more than zero'}")
    if name in RATES and value > 1:
        sys.exit(f"error: {name} is a share, so write 25% as 0.25 or 25%")
    return value


def read_plan(path: Path) -> tuple[dict, dict]:
    with path.open(encoding="utf-8-sig", newline="") as fh:
        rows = {(r.get("input") or "").strip(): r for r in csv.DictReader(fh)}
    plan = {k: number(rows.get(k, {}).get("plan", ""), k) for k in INPUTS}
    missing = [k for k, v in plan.items() if v is None]
    if missing:
        sys.exit(f"error: fill in the plan column for: {', '.join(missing)}")
    return plan, {k: number(rows[k].get("last_actual", ""), k) for k in INPUTS}


def model(p: dict) -> dict:
    """Averages only. New opportunities count when an average deal opened that day would close within the period."""
    window = max(0.0, p["days_in_period"] - p["sales_cycle_days"])
    from_open = p["open_pipeline"] * p["win_rate"]
    gap = max(0.0, p["new_arr_target"] - from_open)
    leads_in_window = p["planned_leads"] * window / p["days_in_period"]
    from_new = leads_in_window * p["lead_to_opportunity"] * p["win_rate"] * p["average_deal"]
    leads_needed = gap / p["average_deal"] / p["win_rate"] / p["lead_to_opportunity"]
    capacity = p["ramped_reps"] * p["deals_per_rep"] * p["average_deal"]
    return {"window": window, "from_open": from_open, "gap": gap, "leads_in_window": leads_in_window, "from_new": from_new,
            "pipeline": from_open + from_new, "leads_needed": leads_needed, "capacity": capacity,
            "expected": min(from_open + from_new, capacity)}


def report(p: dict, last: dict) -> tuple[str, bool]:
    m, target = model(p), p["new_arr_target"]
    money = lambda v: f"{v:,.0f}"  # noqa: E731
    share = m["expected"] / target
    verdict = "ADDS UP" if share >= 1.1 else "TIGHT" if share >= 1 else "DOESN'T ADD UP"
    lines = [f"# Plan check: {verdict}", "",
             f"On these inputs the period closes about **{money(m['expected'])}** of a **{money(target)}** target ({share:.0%}).", "",
             "| Test | Result | The math |", "| --- | --- | --- |"]

    def row(ok: bool, name: str, math_: str) -> None:
        lines.append(f"| {name} | {'PASS' if ok else 'FAIL'} | {math_} |")

    row(m["pipeline"] >= target, "Pipeline",
        f"{money(p['open_pipeline'])} open × {p['win_rate']:.0%} = {money(m['from_open'])}, plus {money(m['from_new'])} from new leads")
    if m["gap"]:
        row(m["leads_in_window"] >= m["leads_needed"], "Timing",
            f"A {p['sales_cycle_days']:.0f}-day cycle leaves the first {m['window']:.0f} days to create deals that close in the period. "
            f"Needed in that window: {math.ceil(m['leads_needed']):,} leads. Planned: {m['leads_in_window']:,.0f}")
    row(m["capacity"] >= target, "Sales capacity",
        f"{p['ramped_reps']:g} reps × {p['deals_per_rep']:g} deals × {money(p['average_deal'])} = {money(m['capacity'])}")

    lines += ["", "## What the plan assumes will improve", ""]
    better = [(k, last[k], p[k]) for k in EASIER_WHEN_HIGHER if last[k] and p[k] > last[k]]
    if last["sales_cycle_days"] and p["sales_cycle_days"] < last["sales_cycle_days"]:
        better.append(("sales_cycle_days", last["sales_cycle_days"], p["sales_cycle_days"]))
    show = lambda k, v: f"{v:.0%}" if k in RATES else f"{v:,.0f}"  # noqa: E731
    lines += [f"- `{k}`: {show(k, a)} last period, {show(k, b)} planned. What will cause that?" for k, a, b in better] or [
        "Nothing gets easier than last period." if any(last[k] for k in EASIER_WHEN_HIGHER) else "Unknown. Fill in `last_actual` to check."]

    lines += ["", "## If one thing goes wrong", "", "| Change | Expected | Share of target |", "| --- | --- | --- |"]
    for label, key, factor in (("Win rate 20% lower", "win_rate", 0.8), ("Average deal 20% smaller", "average_deal", 0.8),
                               ("Sales cycle 20% longer", "sales_cycle_days", 1.2), ("20% fewer leads", "planned_leads", 0.8)):
        changed = {**p, key: p[key] * factor}
        if key == "average_deal":
            changed["open_pipeline"] *= factor  # smaller deals shrink the open ones too
        e = model(changed)["expected"]
        lines.append(f"| {label} | {money(e)} | {e / target:.0%} |")

    lines += ["", "## Cost", ""]
    for label, arr in (("If the target is met", target), ("At the expected result", m["expected"])):
        if arr > 0:
            lines.append(f"- **{label}:** {p['sales_marketing_cost'] / arr:.2f} of sales and marketing cost per 1.00 of new annual revenue. "
                         f"Payback: {p['sales_marketing_cost'] / (arr * p['gross_margin'] / 12):.0f} months.")
    lines += ["", "## What this can't tell you", "",
              "It uses averages, and real deals close early and late. It leaves out churn, expansion and seasonality. "
              "It checks whether the plan is possible, not whether it's a good idea.", ""]
    return "\n".join(lines), share >= 1


def main() -> int:
    ap = argparse.ArgumentParser(description="Check a growth plan's arithmetic")
    ap.add_argument("plan", nargs="?", default="07-growth/growth-plan.csv")
    ap.add_argument("--out", help="Write the Markdown report to this file")
    args = ap.parse_args()
    if not Path(args.plan).is_file():
        sys.exit(f"error: no plan at {args.plan}")
    text, ok = report(*read_plan(Path(args.plan)))
    if args.out:
        Path(args.out).parent.mkdir(parents=True, exist_ok=True)
        Path(args.out).write_text(text, encoding="utf-8")
        print(f"wrote {args.out}")
    else:
        print(text)
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
