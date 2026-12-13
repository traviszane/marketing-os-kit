#!/usr/bin/env python3
"""AX / AEO site audit.

Checks the machine-readable basics that decide whether AI search engines and
AI agents can read your site: crawler access, llms.txt, sitemap, structured
data, page text without JavaScript, titles, headings, labels, and alt text.

Deterministic: plain HTTP requests and HTML parsing. No AI calls, no changes to your site.
Standard library only (Python 3.9+).

Usage (from the repo root):
  python 02-get-found/ax-site-audit.py https://example.com
  python 02-get-found/ax-site-audit.py https://example.com /pricing /about --out digests/ax-audit.md
  python 02-get-found/ax-site-audit.py https://example.com --strict   # exit 1 if any FAIL
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from datetime import date
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse
from urllib.robotparser import RobotFileParser

# AI crawlers worth knowing about. "search" bots fetch pages to cite or answer live;
# "training" bots collect data for model training. Blocking training bots is a policy
# choice; blocking search bots usually means you can't be cited.
AI_BOTS = [
    ("OAI-SearchBot", "search", "ChatGPT search"),
    ("ChatGPT-User", "search", "ChatGPT browsing on a user's request"),
    ("Claude-SearchBot", "search", "Claude search"),
    ("Claude-User", "search", "Claude browsing on a user's request"),
    ("PerplexityBot", "search", "Perplexity search index"),
    ("Perplexity-User", "search", "Perplexity browsing on a user's request"),
    ("Googlebot", "search", "Google Search and AI Overviews"),
    ("Bingbot", "search", "Bing, which several AI search products draw on"),
    ("GPTBot", "training", "OpenAI model training"),
    ("ClaudeBot", "training", "Anthropic model training"),
    ("Google-Extended", "training", "Gemini training/grounding control token"),
    ("Applebot-Extended", "training", "Apple AI training"),
    ("CCBot", "training", "Common Crawl (used by many model builders)"),
]

MIN_TEXT_CHARS = 500  # less visible text than this usually means content needs JavaScript


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.title = ""
        self.meta_description = None
        self.canonical = None
        self.lang = None
        self.h1 = 0
        self.images = 0
        self.images_no_alt = 0
        self.inputs = 0
        self.input_ids_labeled: set[str] = set()
        self.input_ids: list[str] = []
        self.inputs_bare = 0  # no label, no aria, no id: definitely unlabeled
        self.jsonld: list[str] = []
        self.text_chars = 0
        self._stack: list[str] = []
        self._in_jsonld = False
        self._buf: list[str] = []

    def handle_starttag(self, tag, attrs):
        a = {k: (v or "") for k, v in attrs}
        if tag == "html":
            self.lang = a.get("lang") or None
        elif tag == "meta" and a.get("name", "").lower() == "description":
            self.meta_description = a.get("content", "")
        elif tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical = a.get("href")
        elif tag == "h1":
            self.h1 += 1
        elif tag == "img":
            self.images += 1
            if "alt" not in a:
                self.images_no_alt += 1
        elif tag == "label" and a.get("for"):
            self.input_ids_labeled.add(a["for"])
        elif tag in ("input", "select", "textarea"):
            if a.get("type", "").lower() in ("hidden", "submit", "button", "image", "reset"):
                return
            self.inputs += 1
            if a.get("aria-label") or a.get("aria-labelledby") or "label" in self._stack:
                pass  # labeled
            elif a.get("id"):
                self.input_ids.append(a["id"])  # labeled only if a <label for=id> exists
            else:
                self.inputs_bare += 1
        elif tag == "script" and a.get("type", "").lower() == "application/ld+json":
            self._in_jsonld = True
            self._buf = []
        if tag not in ("meta", "link", "img", "input", "br", "hr"):
            self._stack.append(tag)

    def handle_endtag(self, tag):
        if tag == "script" and self._in_jsonld:
            self.jsonld.append("".join(self._buf))
            self._in_jsonld = False
        if tag in self._stack:
            while self._stack and self._stack.pop() != tag:
                pass

    def handle_data(self, data):
        if self._in_jsonld:
            self._buf.append(data)
            return
        if self._stack and self._stack[-1] == "title":
            self.title += data
            return
        if any(t in ("script", "style", "noscript", "template") for t in self._stack):
            return
        self.text_chars += len(" ".join(data.split()))

    @property
    def unlabeled_inputs(self) -> int:
        return self.inputs_bare + sum(1 for i in self.input_ids if i not in self.input_ids_labeled)


def fetch(url: str, user_agent: str) -> tuple[int, str]:
    if urlparse(url).scheme not in ("http", "https"):
        print(f"warn: skipping non-http(s) URL {url!r}", file=sys.stderr)
        return 0, ""
    req = urllib.request.Request(url, headers={"User-Agent": user_agent, "Accept": "text/html,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            charset = resp.headers.get_content_charset() or "utf-8"
            return resp.status, resp.read(3_000_000).decode(charset, errors="replace")
    except urllib.error.HTTPError as e:
        return e.code, ""
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        print(f"warn: could not fetch {url}: {e}", file=sys.stderr)
        return 0, ""


def jsonld_types(blocks: list[str]) -> tuple[list[str], int]:
    types: list[str] = []
    errors = 0

    def collect(node):
        if isinstance(node, dict):
            t = node.get("@type")
            if isinstance(t, str):
                types.append(t)
            elif isinstance(t, list):
                types.extend(str(x) for x in t)
            for v in node.values():
                collect(v)
        elif isinstance(node, list):
            for v in node:
                collect(v)

    for raw in blocks:
        try:
            collect(json.loads(raw))
        except json.JSONDecodeError:
            errors += 1
    return sorted(set(types)), errors


class Report:
    def __init__(self) -> None:
        self.lines: list[str] = []
        self.counts = {"PASS": 0, "WARN": 0, "FAIL": 0, "INFO": 0}

    def check(self, status: str, label: str, detail: str = "") -> None:
        self.counts[status] += 1
        self.lines.append(f"- **[{status}]** {label}" + (f" — {detail}" if detail else ""))

    def section(self, title: str) -> None:
        self.lines += ["", f"## {title}", ""]


def audit_site(base: str, rep: Report, ua: str) -> None:
    rep.section("Site-wide")
    root = f"{urlparse(base).scheme}://{urlparse(base).netloc}"

    status, robots_txt = fetch(urljoin(root, "/robots.txt"), ua)
    sitemaps: list[str] = []
    if status == 200 and robots_txt.strip():
        rep.check("PASS", "robots.txt found")
        rp = RobotFileParser()
        rp.parse(robots_txt.splitlines())
        blocked_search = []
        blocked_training = []
        for bot, kind, desc in AI_BOTS:
            if not rp.can_fetch(bot, urljoin(root, "/")):
                (blocked_search if kind == "search" else blocked_training).append(f"{bot} ({desc})")
        if blocked_search:
            rep.check("FAIL", "robots.txt blocks AI search crawlers", "; ".join(blocked_search))
        else:
            rep.check("PASS", "AI search crawlers allowed on /")
        if blocked_training:
            rep.check("INFO", "Training crawlers blocked (a policy choice, not an error)", "; ".join(blocked_training))
        else:
            rep.check("INFO", "Training crawlers allowed", "Decide deliberately; see ax-readiness-checklist.md")
        sitemaps = [l.split(":", 1)[1].strip() for l in robots_txt.splitlines() if l.lower().startswith("sitemap:")]
    elif status in (404, 410):
        rep.check("WARN", "No robots.txt", "All crawlers allowed by default; add one with a Sitemap: line")
    else:
        rep.check("WARN", "robots.txt could not be read", f"HTTP {status}")

    if sitemaps:
        rep.check("PASS", "Sitemap listed in robots.txt", ", ".join(sitemaps[:3]))
    else:
        s_status, _ = fetch(urljoin(root, "/sitemap.xml"), ua)
        if s_status == 200:
            rep.check("WARN", "sitemap.xml exists but isn't listed in robots.txt")
        else:
            rep.check("FAIL", "No sitemap found", "Add /sitemap.xml and list it in robots.txt")

    l_status, llms = fetch(urljoin(root, "/llms.txt"), ua)
    if l_status == 200 and llms.lstrip().startswith("# "):
        links = llms.count("](")
        rep.check("PASS", "llms.txt found", f"{links} link(s)")
    elif l_status == 200:
        rep.check("WARN", "llms.txt found but doesn't start with a '# Name' heading", "See llms.txt.example")
    else:
        rep.check("WARN", "No llms.txt", "Optional but cheap; see llms.txt.example")


def audit_page(url: str, rep: Report, ua: str) -> None:
    rep.section(f"Page: {url}")
    status, html = fetch(url, ua)
    if status != 200 or not html:
        rep.check("FAIL", "Page did not load", f"HTTP {status}")
        return
    p = PageParser()
    p.feed(html)

    if p.text_chars >= MIN_TEXT_CHARS:
        rep.check("PASS", "Readable without JavaScript", f"~{p.text_chars:,} characters of text in the HTML")
    else:
        rep.check("FAIL", "Very little text without JavaScript", f"~{p.text_chars} characters; agents and some crawlers may see an empty page")

    title = " ".join(p.title.split())
    if 10 <= len(title) <= 70:
        rep.check("PASS", "Title", f'"{title}"')
    else:
        rep.check("WARN", "Title missing or unusual length", f'"{title}" ({len(title)} chars; aim for 10–70)')

    md = (p.meta_description or "").strip()
    if 70 <= len(md) <= 170:
        rep.check("PASS", "Meta description", f"{len(md)} chars")
    else:
        rep.check("WARN", "Meta description missing or unusual length", f"{len(md)} chars; aim for 70–170 stating the takeaway")

    rep.check("PASS" if p.h1 == 1 else "WARN", "One <h1>", f"found {p.h1}")
    rep.check("PASS" if p.lang else "WARN", "<html lang> set", p.lang or "missing")
    rep.check("PASS" if p.canonical else "WARN", "Canonical URL", p.canonical or "missing")

    types, errors = jsonld_types(p.jsonld)
    if errors:
        rep.check("FAIL", "Invalid JSON-LD", f"{errors} block(s) failed to parse")
    if types:
        rep.check("PASS", "Structured data (JSON-LD)", ", ".join(types))
    elif not errors:
        rep.check("WARN", "No structured data", "Add the schema template for your business type")

    if p.images:
        if p.images_no_alt:
            rep.check("WARN", "Images missing alt attributes", f"{p.images_no_alt} of {p.images}")
        else:
            rep.check("PASS", "All images have alt attributes", f"{p.images} image(s)")

    if p.inputs:
        unlabeled = p.unlabeled_inputs
        if unlabeled > 0:
            rep.check("WARN", "Form fields without labels", f"{unlabeled} of {p.inputs}; agents fill forms by label")
        else:
            rep.check("PASS", "Form fields labeled", f"{p.inputs} field(s)")


def main() -> int:
    ap = argparse.ArgumentParser(description="AX / AEO site audit")
    ap.add_argument("url", nargs="?", default=os.environ.get("AX_AUDIT_URL"), help="Homepage URL (or set AX_AUDIT_URL)")
    ap.add_argument("paths", nargs="*", help="Extra paths to audit, e.g. /pricing /about")
    ap.add_argument("--out", help="Write the Markdown report to this file")
    ap.add_argument("--strict", action="store_true", help="Exit 1 if any check FAILs")
    args = ap.parse_args()
    if not args.url:
        ap.error("pass a URL or set AX_AUDIT_URL")

    base = args.url if "://" in args.url else f"https://{args.url}"
    ua = os.environ.get("RADAR_USER_AGENT", "marketing-os-ax-audit/1.0")
    extra = [p.strip() for p in (os.environ.get("AX_AUDIT_PATHS", "").split(",") + args.paths) if p.strip()]

    rep = Report()
    audit_site(base, rep, ua)
    for u in [base] + [urljoin(base, p) for p in extra]:
        audit_page(u, rep, ua)

    c = rep.counts
    header = [
        f"# AX / AEO Site Audit — {urlparse(base).netloc} — {date.today().isoformat()}",
        "",
        f"**{c['PASS']} pass · {c['WARN']} warn · {c['FAIL']} fail · {c['INFO']} info**",
        "",
        "> Automated checks of machine-readable basics. It can't judge whether your answers are good;",
        "> use `ai-visibility-tracker.csv` and `ax-readiness-checklist.md` for that.",
    ]
    report = "\n".join(header + rep.lines) + "\n"
    if args.out:
        os.makedirs(os.path.dirname(args.out) or ".", exist_ok=True)
        with open(args.out, "w", encoding="utf-8") as f:
            f.write(report)
        print(f"wrote {args.out}")
    else:
        print(report)
    return 1 if args.strict and c["FAIL"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
