import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { checkCss, checkHeaders, checkHtml } from "../scripts/verify-dist";
import worker from "../worker/index";

const read = (p: string) => readFileSync(p, "utf8");
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));

describe("response headers (public/_headers)", () => {
  const headers = read("public/_headers");

  it("pass the deploy gate with no problems", () => expect(checkHeaders(headers)).toEqual([]));

  it("gate flags a weakened policy", () => {
    const weak = headers.replace("style-src 'self'", "style-src 'self' 'unsafe-inline'").replace(/^\s*X-Frame-Options.*$/m, "");
    const problems = checkHeaders(weak);
    expect(problems.some((p) => p.includes("unsafe-inline"))).toBe(true);
    expect(problems.some((p) => p.includes("X-Frame-Options"))).toBe(true);
  });
});

describe("HTML gate (scripts/verify-dist.ts)", () => {
  const ok = `<html><head><script type="module" src="/_astro/app.js"></script>
    <script type="application/json" id="d">{"a":"\\u003c/script>"}</script></head>
    <body><a href="https://traviszane.com" target="_blank" rel="noopener">x</a><a href="#build">b</a>
    <a href="mailto:x@traviszane.com">m</a><img src="/og.png"></body></html>`;

  it("accepts a clean page", () => expect(checkHtml(ok)).toEqual([]));

  it.each([
    ["inline script", `<script>alert(1)</script>`],
    ["external script", `<script src="https://cdn.example/x.js"></script>`],
    ["style attribute", `<div style="color:red"></div>`],
    ["style block", `<style>body{}</style>`],
    ["event handler", `<img src="/a.png" onerror="alert(1)">`],
    ["javascript: URL", `<a href="javascript:alert(1)">x</a>`],
    ["insecure http", `<a href="http://traviszane.com">x</a>`],
    ["unexpected link", `<a href="https://evil.example">x</a>`],
    ["tabnabbing", `<a href="https://traviszane.com" target="_blank">x</a>`],
    ["external image", `<img src="https://tracker.example/p.gif">`],
    ["iframe", `<iframe src="https://evil.example"></iframe>`],
  ])("rejects %s", (_name, snippet) => {
    expect(checkHtml(`<html><body>${snippet}</body></html>`).length).toBeGreaterThan(0);
  });

  it("rejects data: and external URLs in CSS", () => {
    expect(checkCss("@font-face{src:url(data:font/woff2;base64,AA)}", "a.css").length).toBe(1);
    expect(checkCss("a{background:url(https://tracker.example/x.png)}", "a.css").length).toBe(1);
    expect(checkCss("@font-face{src:url(/_astro/a.woff2)}", "a.css")).toEqual([]);
  });
});

describe("page code", () => {
  const files = walk("src").filter((f) => /\.(ts|astro)$/.test(f));

  it("never writes raw HTML or evaluates strings", () => {
    const sinks = /\b(innerHTML|outerHTML|insertAdjacentHTML|document\.write|eval\s*\(|new Function\s*\()/;
    for (const f of files) expect(sinks.test(read(f)), f).toBe(false);
  });

  it("escapes the embedded content JSON so it can't close its script tag", () => {
    expect(read("src/pages/index.astro")).toMatch(/JSON\.stringify\(content\)\.replace\(\/<\/g, "\\\\u003c"\)/);
  });

  it("only restores saved answers that match a known option", () => {
    expect(read("src/scripts/app.ts")).toMatch(/q\.options\.some\(\(o\) => o\.id === value\)/);
  });
});

describe("the site follows its own AEO + AX advice", () => {
  it("has robots.txt, a sitemap, llms.txt and structured data", () => {
    expect(read("public/robots.txt")).toContain("Sitemap: https://kit.traviszane.com/sitemap.xml");
    expect(read("public/sitemap.xml")).toContain("<loc>https://kit.traviszane.com/</loc>");
    expect(read("public/llms.txt")).toMatch(/^# /);
    const page = read("src/pages/index.astro");
    expect(page).toMatch(/type="application\/ld\+json"/);
    expect(page).toMatch(/\}\)\.replace\(\/<\/g, "\\\\u003c"\)/);
  });
});

describe("edge worker (worker/index.ts)", () => {
  const assets = { fetch: async () => new Response("asset", { status: 200 }) };
  const req = (url: string, init: RequestInit = {}, tlsVersion = "TLSv1.3") => {
    const r = new Request(url, init) as Request & { cf?: { tlsVersion: string } };
    Object.defineProperty(r, "cf", { value: { tlsVersion } });
    return r;
  };

  it("redirects HTTP to HTTPS, keeping path and query", async () => {
    const res = await worker.fetch(req("http://kit.traviszane.com/a?b=1"), { ASSETS: assets });
    expect(res.status).toBe(308);
    expect(res.headers.get("Location")).toBe("https://kit.traviszane.com/a?b=1");
  });

  it.each(["TLSv1", "TLSv1.1"])("refuses %s", async (tls) => {
    const res = await worker.fetch(req("https://kit.traviszane.com/", {}, tls), { ASSETS: assets });
    expect(res.status).toBe(426);
  });

  it.each(["POST", "PUT", "DELETE", "PATCH"])("rejects %s", async (method) => {
    const res = await worker.fetch(req("https://kit.traviszane.com/", { method }), { ASSETS: assets });
    expect(res.status).toBe(405);
  });

  it("ignores the hostname: only the explicit dev switch allows HTTP", async () => {
    expect((await worker.fetch(req("http://localhost/"), { ASSETS: assets })).status).toBe(308);
    expect((await worker.fetch(req("http://localhost/"), { ASSETS: assets, ALLOW_HTTP: "1" })).status).toBe(200);
  });

  it("serves GET over modern TLS from static assets", async () => {
    const res = await worker.fetch(req("https://kit.traviszane.com/"), { ASSETS: assets });
    expect(await res.text()).toBe("asset");
  });
});

describe("deploy config (wrangler.jsonc)", () => {
  const cfg = JSON.parse(read("wrangler.jsonc").replace(/^\s*\/\/.*$/gm, ""));

  it("runs the guard before every asset and exposes only the custom domain", () => {
    expect(cfg.assets.run_worker_first).toBe(true);
    expect(cfg.workers_dev).toBe(false);
    expect(cfg.preview_urls).toBe(false);
    expect(cfg.routes).toEqual([{ pattern: "kit.traviszane.com", custom_domain: true }]);
  });

  it("never ships the local-dev HTTP switch", () => {
    expect(cfg.vars?.ALLOW_HTTP).toBeUndefined();
    expect(JSON.stringify(cfg)).not.toMatch(/ALLOW_HTTP/);
  });
});

describe("this repo's CI", () => {
  const wf = read(".github/workflows/test.yml");

  it("uses a read-only token and SHA-pinned actions", () => {
    expect(wf).toMatch(/permissions:\s*\n\s*contents: read/);
    const uses = [...wf.matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]);
    expect(uses.length).toBeGreaterThan(0);
    for (const u of uses) expect(u, u).toMatch(/@[0-9a-f]{40}$/);
  });

  it("runs the deploy security gate", () => expect(wf).toMatch(/verify:dist/));
});

describe("downloadable kit", () => {
  const workflows = walk("content/root/.github/workflows");

  it.each(workflows)("%s pins every Action to a full commit SHA", (f) => {
    const uses = [...read(f).matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]);
    expect(uses.length).toBeGreaterThan(0);
    for (const u of uses) expect(u, u).toMatch(/@[0-9a-f]{40}$/);
  });

  it.each(workflows)("%s never interpolates expressions into shell commands", (f) => {
    // Covers one-line and block (run: |) commands.
    for (const run of read(f).matchAll(/^( *)(?:- )?run:(.*(?:\n\1 +.*)*)/gm)) expect(run[2], run[2]).not.toMatch(/\$\{\{/);
  });

  it("the AI kit workflows can only read code and open issues", () => {
    for (const n of ["daily-scout", "weekly-hf-audit"]) {
      const wf = read(`content/root/.github/workflows/${n}.yml`);
      expect(wf).toMatch(/permissions:\n  contents: read\n  issues: write\n\n/);
      expect(wf).toContain("persist-credentials: false");
    }
  });

  it("the claims check workflow can only read", () => {
    const wf = read("content/root/.github/workflows/claims-check.yml");
    expect(wf).toMatch(/permissions:\n  contents: read\n\n/);
    expect(wf).not.toMatch(/pull_request_target|secrets\./);
  });

  it("the scout's GitHub token goes only to GitHub, and never follows a redirect", () => {
    const src = read("content/automation/scout/scout.py");
    expect(src).toMatch(/add_unredirected_header\("Authorization"/);
    expect(src.match(/, token\)/g)).toHaveLength(2); // get_json passing it on, and the api.github.com call
  });

  it("the AI kit scripts cap response sizes and send nothing but GET requests", () => {
    for (const f of ["content/automation/scout/scout.py", "content/automation/hf-audit.py"]) {
      expect(read(f)).toMatch(/resp\.read\(MAX_\w+ \+ 1\)/);
      expect(read(f)).not.toMatch(/method=|data=|subprocess|os\.system|eval\(/);
    }
  });

  it("Python scripts only fetch http(s) URLs and parse feeds with defusedxml", () => {
    const collector = read("content/automation/trend-radar/collector.py");
    const audit = read("content/automation/site-audit.py");
    for (const src of [collector, audit]) expect(src).toMatch(/scheme not in \("http", "https"\)/);
    expect(collector).toMatch(/from defusedxml\.ElementTree import fromstring/);
    expect(collector).not.toMatch(/ET\.fromstring\(/);
    expect(read("content/automation/requirements.txt")).toMatch(/^defusedxml/m);
  });

  it("classifier escapes third-party feed text in the digest", () => {
    expect(read("content/automation/trend-radar/classifier.py")).toMatch(/md_text\(item\['title'\]\)/);
  });

  it("CSV templates can't run spreadsheet formulas", () => {
    for (const f of walk("content").filter((p) => p.endsWith(".csv"))) {
      for (const cell of read(f).split(/[,\n]/)) expect(cell.trim().replace(/^"/, ""), f).not.toMatch(/^[=+\-@]/);
    }
  });

  it("no secrets or real credentials in any template", () => {
    const secret = /(gh[pousr]_[A-Za-z0-9]{20,}|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|xox[bp]-|-----BEGIN [A-Z ]*PRIVATE KEY)/;
    for (const f of walk("content")) expect(secret.test(read(f)), f).toBe(false);
  });
});
