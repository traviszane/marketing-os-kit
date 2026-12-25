#!/usr/bin/env python3
"""Daily scout.

Looks for people working on, asking about, or struggling with the problems you care about:
arXiv, OpenAlex (journals and other preprints), Hugging Face papers, models, datasets and
discussions, public GitHub issues, and Hacker News. Writes <SCOUT_OUTPUT_DIR>/YYYY-MM-DD-scout.md.

Uses public APIs, not page scraping. Every match is explained. No AI calls, no posting.
Run from the repo root:  python automation/scout/scout.py
"""

from __future__ import annotations

import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote, urlencode, urlparse

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "automation/trend-radar"))

import yaml  # noqa: E402
from classifier import keyword_pattern, md_link, md_text  # noqa: E402
from collector import MAX_FEED_BYTES, gunzip, load_dotenv, parse_date, safe_fromstring, strip_html  # noqa: E402

ATOM = "{http://www.w3.org/2005/Atom}"
HF = "https://huggingface.co"
USER_AGENT = "marketing-os-scout/1.0"
REMEMBER_DAYS = 180

SECTIONS = [
    ("ours", "About your work", "Someone mentions you by name, or opened a discussion on your repositories."),
    ("gap", "Possible gaps and unsolved problems", "The text matches one of your topics and describes something that isn't solved. Read the source before believing it."),
    ("talk", "Conversations", "People discussing your topics."),
    ("paper", "New papers in your area", ""),
    ("artifact", "New models and datasets", ""),
]


# ---- fetching ----

def get(url: str, token: str = "") -> bytes:
    if urlparse(url).scheme not in ("http", "https"):
        raise ValueError("only http(s) URLs are allowed")
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    if token:
        req.add_unredirected_header("Authorization", f"Bearer {token}")  # never follows a redirect to another host
    for attempt in (1, 2):
        try:
            with urllib.request.urlopen(req, timeout=30) as resp:
                body = resp.read(MAX_FEED_BYTES + 1)
            break
        except urllib.error.HTTPError as exc:
            if attempt == 2 or exc.code not in (429, 500, 502, 503, 504):
                raise
            time.sleep(10)
    if len(body) > MAX_FEED_BYTES:
        raise ValueError("response too large; skipped")
    return gunzip(body)


def get_json(url: str, token: str = ""):
    return json.loads(get(url, token))


def item(kind: str, source: str, key: str, title: str, url: str, text: str = "", when: datetime | None = None, **extra) -> dict:
    return {"kind": kind, "source": source, "key": key, "title": strip_html(html.unescape(title or "")),
            "url": url or "", "text": strip_html(html.unescape(text or "")), "when": when, **extra}


def arxiv_key(url_or_id: str) -> str:
    """Same paper, same key, whichever site it was found on and whichever version."""
    found = re.search(r"(\d{4}\.\d{4,5})", url_or_id or "")
    return f"arxiv:{found.group(1)}" if found else (url_or_id or "")


# ---- sources: each yields items and may raise; main() reports failures ----

def from_arxiv(cfg: dict, since: datetime):
    for n, topic in enumerate(cfg["topics"]):
        if n:
            time.sleep(3)  # arXiv asks API users to wait three seconds between requests
        query = " OR ".join(f'all:"{p}"' for p in topic["phrases"])
        root = safe_fromstring(get("https://export.arxiv.org/api/query?" + urlencode({
            "search_query": query, "sortBy": "submittedDate", "sortOrder": "descending", "max_results": 50})))
        for e in root.iter(f"{ATOM}entry"):
            url = (e.findtext(f"{ATOM}id") or "").replace("http://", "https://")
            yield item("paper", "arXiv", arxiv_key(url), e.findtext(f"{ATOM}title"), url,
                       e.findtext(f"{ATOM}summary"), parse_date(e.findtext(f"{ATOM}published")))


def from_openalex(cfg: dict, since: datetime):
    key = os.environ.get("OPENALEX_API_KEY", "")
    for topic in cfg["topics"]:
        phrases = "|".join('"' + re.sub(r'[",|:]', " ", p) + '"' for p in topic["phrases"])
        params = {"filter": f"title_and_abstract.search:{phrases},from_publication_date:{since.date()},to_publication_date:{date.today()}",
                  "sort": "publication_date:desc", "per-page": 50}
        if key:
            params["api_key"] = key
        for w in get_json("https://api.openalex.org/works?" + urlencode(params)).get("results", []):
            words = sorted((pos, word) for word, places in (w.get("abstract_inverted_index") or {}).items() for pos in places)
            landing = (w.get("primary_location") or {}).get("landing_page_url") or w.get("doi") or w.get("id")
            key_ = arxiv_key(landing) if "arxiv" in (landing or "").lower() else w.get("doi") or w.get("id")
            yield item("paper", "OpenAlex", key_, w.get("title"), landing, " ".join(word for _, word in words),
                       parse_date(w.get("publication_date")))


def from_hf_papers(cfg: dict, since: datetime):
    batches = [get_json(f"{HF}/api/daily_papers?limit=100")]
    batches += [get_json(f"{HF}/api/papers/search?" + urlencode({"q": p})) for t in cfg["topics"] for p in t["phrases"]]
    for batch in batches:
        for row in batch:
            p = row.get("paper") or {}
            when = parse_date(p.get("submittedOnDailyAt") or p.get("publishedAt"))
            yield item("paper", "Hugging Face Papers", arxiv_key(p.get("id", "")), p.get("title"),
                       f"{HF}/papers/{quote(str(p.get('id', '')))}", p.get("summary"), when)


def from_hf_hub(cfg: dict, since: datetime):
    for topic in cfg["topics"]:
        for term in topic.get("hub_search") or []:
            for kind in ("models", "datasets"):
                rows = get_json(f"{HF}/api/{kind}?" + urlencode({"search": term, "sort": "createdAt", "direction": -1, "limit": 20}))
                for r in rows:
                    path = r["id"] if kind == "models" else f"datasets/{r['id']}"
                    yield item("artifact", f"Hugging Face {kind}", f"hf:{path}", r["id"], f"{HF}/{quote(path)}", "",
                               parse_date(r.get("createdAt")), topic=topic["name"], why=f'name search "{term}"')


def from_hf_discussions(cfg: dict, since: datetime):
    you = cfg.get("you") or {}
    repos = [(r, False) for r in you.get("watch_repos") or []]
    org = you.get("hugging_face")
    if org:
        for kind in ("models", "datasets"):
            rows = get_json(f"{HF}/api/{kind}?" + urlencode({"author": org, "sort": "lastModified", "direction": -1, "limit": 15}))
            repos += [(r["id"] if kind == "models" else f"datasets/{r['id']}", True) for r in rows]
    for repo, ours in repos:
        api = repo if repo.startswith(("datasets/", "spaces/")) else f"models/{repo}"
        for d in get_json(f"{HF}/api/{quote(api)}/discussions").get("discussions", []):
            yield item("talk", f"Discussion on {repo}", f"hf:{repo}#{d['num']}", d.get("title"),
                       f"{HF}/{quote(repo)}/discussions/{int(d['num'])}", "", parse_date(d.get("createdAt")), ours=ours)


def from_hacker_news(cfg: dict, since: datetime):
    for topic in cfg["topics"]:
        for phrase in topic["phrases"]:
            hits = get_json("https://hn.algolia.com/api/v1/search_by_date?" + urlencode({
                "query": f'"{phrase}"', "tags": "(story,comment)", "hitsPerPage": 30,
                "numericFilters": f"created_at_i>{int(since.timestamp())}"})).get("hits", [])
            for h in hits:
                yield item("talk", "Hacker News", f"hn:{h['objectID']}", h.get("title") or f"Comment on: {h.get('story_title') or 'a thread'}",
                           f"https://news.ycombinator.com/item?id={quote(str(h['objectID']))}",
                           h.get("comment_text") or h.get("story_text"), parse_date(h.get("created_at")))


def issue_text(body: str) -> str:
    """Drops headings, checkboxes and hidden notes: issue templates are full of them, and nobody typed them."""
    body = re.sub(r"<!--.*?-->", " ", body[:20_000], flags=re.S)
    body = re.sub(r"A clear and concise description of[^\n]*|I'm always frustrated when \[\.\.\.\]|Add any other context[^\n]*", " ", body)
    return re.sub(r"^[ \t]*(?:(?:#+ |[-*] \[[ xX]\])[^\n]*|\*\*[^*\n]+\*\*:?[ \t]*)$", " ", body, flags=re.M)


def from_github_issues(cfg: dict, since: datetime):
    """Public issues only. The token GitHub Actions provides raises the search limit; it's optional elsewhere."""
    token = os.environ.get("GITHUB_TOKEN", "")
    # Most issues are a team's own to-do list, so ask GitHub for people who are stuck. It allows five ORs.
    stuck = " OR ".join([f'"{g}"' for g in cfg.get("gap_phrases") or [] if not re.search(r'[*"]', g)][:5])
    first = True
    for topic in cfg["topics"]:
        for phrase in topic["phrases"]:
            if not first:
                time.sleep(2.5 if token else 7)  # search allows 30 requests a minute with a token, 10 without
            first = False
            query = f'"{phrase.replace(chr(34), " ")}" {f"({stuck}) " if stuck else ""}in:title,body is:issue is:public created:>={since.date()}'
            for r in get_json("https://api.github.com/search/issues?" + urlencode({
                    "q": query, "advanced_search": "true", "sort": "created", "order": "desc", "per_page": 100}), token).get("items", []):
                # Skip bots, and people writing to-do lists in their own repository.
                if (r.get("user") or {}).get("type") == "Bot" or r.get("author_association") == "OWNER":
                    continue
                repo = "/".join(urlparse(r["html_url"]).path.split("/")[1:3])
                yield item("talk", f"GitHub issue in {repo}", f"gh:{r['html_url']}", r.get("title"), r["html_url"],
                           issue_text(r.get("body") or ""), parse_date(r.get("created_at")), needs_gap=True)


SOURCES = {
    "arxiv": from_arxiv,
    "openalex": from_openalex,
    "hugging_face_papers": from_hf_papers,
    "hugging_face_hub": from_hf_hub,
    "hugging_face_discussions": from_hf_discussions,
    "github_issues": from_github_issues,
    "hacker_news": from_hacker_news,
}


# ---- matching ----

def sentence_with(text: str, pattern: re.Pattern[str]) -> str:
    for s in re.split(r"(?<=[.!?])\s+", text):
        if pattern.search(s.lower()):
            return s.strip()
    return ""


def classify(it: dict, cfg: dict) -> dict | None:
    """Adds section, score and reasons, or returns None when the item isn't relevant."""
    title, body = it["title"].lower(), it["text"].lower()
    score, why, topics = 0, [], set()
    for topic in cfg["topics"]:
        context = topic.get("must_include") or []
        if context and not any(keyword_pattern(c).search(f"{title} {body}") for c in context):
            continue
        for phrase in topic["phrases"]:
            pattern = keyword_pattern(phrase)
            if pattern.search(title):
                score += 3
            elif pattern.search(body):
                score += 1
            else:
                continue
            topics.add(topic["name"])
            why.append(f'{topic["name"]}: "{phrase}"')
    if it.get("topic"):
        score += 1
        topics.add(it["topic"])
        why.append(f'{it["topic"]}: {it["why"]}')

    section = it["kind"]
    ours = [m for m in (cfg.get("you") or {}).get("mentions") or [] if keyword_pattern(m).search(f"{title} {body}")]
    if it.get("ours") or ours:
        section, score = "ours", score + 5
        why += [f'mentions "{m}"' for m in ours] or ["on your repository"]
    elif not topics:
        return None
    elif it["kind"] != "artifact":
        for phrase in cfg.get("gap_phrases") or []:
            quote_ = sentence_with(f"{it['title']}. {it['text']}", keyword_pattern(phrase))
            if quote_:
                section, score = "gap", score + 2
                it["gap"] = quote_
                why.append(f'gap phrase: "{phrase}"')
                break
        else:
            if it.get("needs_gap"):  # most issues are a team's own tasks; only keep someone stuck or asking
                return None
    return {**it, "section": section, "score": score, "reasons": why}


def clean_config(cfg: dict) -> dict:
    topics = [t for t in cfg.get("topics") or [] if t.get("name") and t.get("phrases")]
    if not topics:
        sys.exit("error: add at least one topic with phrases to scout.yaml")
    return {**cfg, "topics": topics}


# ---- output ----

def top(found: list[dict], section: str) -> list[dict]:
    return sorted((f for f in found if f["section"] == section), key=lambda f: (-f["score"], f["title"]))


def render(found: list[dict], failed: list[str], name: str, today: str, limit: int) -> str:
    lines = [f"# Daily scout: {md_text(name)} — {today} (DRAFT)", "",
             "> Found by phrase matching. Nothing here has been read or verified by a person.",
             "> Triage it with the scout skill in 06-signals, then open the source before you act.", ""]
    if failed:
        lines += [f"**Not checked today:** {', '.join(failed)}. Results may be missing from these sources.", ""]
    for key, heading, note in SECTIONS:
        rows = top(found, key)
        if not rows:
            continue
        lines += [f"## {heading} ({len(rows)})", ""] + ([note, ""] if note else [])
        for f in rows[:limit]:
            when = f" · {f['when'].date()}" if f["when"] else ""
            lines += [f"### {md_text(f['title'][:200])}", f"- **Where:** {md_text(f['source'])}{when} · {md_link(f['url'])}",
                      f"- **Why it's here:** {md_text('; '.join(f['reasons'][:4]))}"]
            if f.get("gap"):
                lines.append(f"- **Gap sentence:** {md_text(f['gap'][:400])}")
            elif f["text"]:
                lines.append(f"- **Text:** {md_text(f['text'][:280])}")
            lines.append("")
        if len(rows) > limit:
            lines += [f"_{len(rows) - limit} lower-scoring item(s) held for tomorrow. Narrow your phrases if this happens often._", ""]
    if not found:
        lines.append("_Nothing new today._")
    return "\n".join(lines) + "\n"


def main() -> int:
    load_dotenv()
    path = next((HERE / n for n in ("scout.yaml", "scout.example.yaml") if (HERE / n).exists()), None)
    if path is None:
        sys.exit("error: no scout.yaml found next to scout.py")
    if path.name != "scout.yaml":
        print("note: using scout.example.yaml; copy it to scout.yaml and edit.", file=sys.stderr)
    cfg = clean_config(yaml.safe_load(path.read_text(encoding="utf-8")) or {})
    out_dir = Path(os.environ.get("SCOUT_OUTPUT_DIR", "digests/scout"))
    out_dir.mkdir(parents=True, exist_ok=True)
    now = datetime.now(timezone.utc)
    since = now - timedelta(days=int(cfg.get("lookback_days", 7)))

    # Remember what was already shown, so a daily run only shows what's new.
    seen_path = out_dir / "seen.json"
    seen: dict[str, str] = json.loads(seen_path.read_text(encoding="utf-8")) if seen_path.exists() else {}

    enabled = [s for s in SOURCES if (cfg.get("sources") or {}).get(s, True)]
    found: dict[str, dict] = {}
    failed = []
    for name in enabled:
        count = 0
        try:
            for it in SOURCES[name](cfg, since):
                if not it["title"] or it["key"] in seen:
                    continue
                if it["key"] in found:
                    also = found[it["key"]]
                    if it["source"] not in also["source"]:
                        also["source"] += f", {it['source']}"
                    continue
                if it["when"] is None or not since <= it["when"] <= now + timedelta(days=1):
                    continue
                match = classify(it, cfg)
                if match:
                    found[it["key"]] = match
                    count += 1
        except Exception as exc:  # one source being down should not hide the others
            failed.append(name)
            print(f"warn: {name}: {type(exc).__name__}: {exc}", file=sys.stderr)
        print(f"{name}: {count} new match(es)")

    if enabled and len(failed) == len(enabled):
        sys.exit("error: every source failed. Nothing was checked today.")

    today = now.date().isoformat()
    limit = int(cfg.get("max_per_section", 10))
    who = (cfg.get("you") or {}).get("name") or "your team"
    out_path = out_dir / f"{today}-scout.md"
    run = 2
    while found and out_path.exists():  # a second run on the same day must not replace the first report
        out_path = out_dir / f"{today}-scout-{run}.md"
        run += 1
    if found or not out_path.exists():
        report = render(list(found.values()), failed, who, today, limit)
        out_path.write_text(report[:60_000], encoding="utf-8")  # GitHub refuses issues over 65,536 characters

    cutoff = (now - timedelta(days=REMEMBER_DAYS)).date().isoformat()
    seen = {k: d for k, d in seen.items() if d >= cutoff} | {
        f["key"]: today for s, _, _ in SECTIONS for f in top(list(found.values()), s)[:limit]}
    seen_path.write_text(json.dumps(seen, indent=0, sort_keys=True), encoding="utf-8")

    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as fh:
            fh.write(f"found={len(found)}\nreport={out_path}\n")
    print(f"wrote {len(found)} item(s) to {out_path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
