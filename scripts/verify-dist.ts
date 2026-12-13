/**
 * Post-build security gate. Runs before every deploy (`bun run deploy`) and exits 1
 * if the built site breaks any rule the CSP and headers depend on.
 *
 *   bun scripts/verify-dist.ts [distDir]
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const DIST = process.argv[2] ?? "dist";
const ALLOWED_EXTERNAL = [/^https:\/\/traviszane\.com(\/|$)/, /^https:\/\/kit\.traviszane\.com(\/|$)/, /^mailto:/];

export function checkHtml(html: string, file = "index.html"): string[] {
  const problems: string[] = [];
  const bad = (msg: string) => problems.push(`${file}: ${msg}`);

  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attrs = m[1];
    const isData = /type\s*=\s*["']application\/(ld\+)?json["']/i.test(attrs);
    if (!isData && !/\bsrc\s*=/.test(attrs)) bad("inline executable <script> (blocked by CSP; move it to a file)");
    if (/\bsrc\s*=\s*["'](?!\/)/i.test(attrs)) bad(`script from another origin: ${attrs.trim()}`);
    if (isData && /<\/script/i.test(m[2])) bad("JSON data block contains a closing script tag");
  }
  if (/<style\b/i.test(html)) bad("inline <style> block (CSP has no 'unsafe-inline')");
  if (/\sstyle\s*=/i.test(html)) bad("style= attribute (CSP has no 'unsafe-inline')");
  if (/\son[a-z]+\s*=/i.test(html.replace(/<script\b[\s\S]*?<\/script>/gi, ""))) bad("inline event handler (on*=)");
  if (/(?:href|src|action)\s*=\s*["']\s*javascript:/i.test(html)) bad("javascript: URL");
  if (/<(iframe|object|embed|form)\b[^>]*\b(action|src|data)\s*=/i.test(html)) bad("iframe/object/embed/form with a target");

  for (const m of html.matchAll(/<(a|link|img|script|source)\b[^>]*?\b(href|src)\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const [tag, kind, url] = [m[1].toLowerCase(), m[2], m[3]];
    if (url.startsWith("/") || url.startsWith("#")) continue;
    if (url.startsWith("http://")) bad(`insecure http:// URL: ${url}`);
    // <link rel=canonical> and og: values are metadata, not loads.
    if (tag === "link" && /rel\s*=\s*["']canonical/i.test(m[0])) continue;
    if (tag !== "a") bad(`${tag} ${kind} loads from another origin: ${url}`);
    else if (!ALLOWED_EXTERNAL.some((re) => re.test(url))) bad(`link to unexpected destination: ${url}`);
    if (tag === "a" && /target\s*=\s*["']_blank/i.test(m[0]) && !/rel\s*=\s*["'][^"']*noopener/i.test(m[0])) {
      bad(`target=_blank without rel=noopener: ${url}`);
    }
  }
  return problems;
}

export function checkCss(css: string, file: string): string[] {
  const problems: string[] = [];
  if (/url\(\s*["']?data:/i.test(css)) problems.push(`${file}: data: URI (blocked by CSP)`);
  for (const m of css.matchAll(/url\(\s*["']?(https?:)?\/\/([^"')]+)/gi)) problems.push(`${file}: external url(): ${m[2]}`);
  if (/@import\s+(url\()?["']?https?:/i.test(css)) problems.push(`${file}: external @import`);
  return problems;
}

export function checkHeaders(text: string): string[] {
  const problems: string[] = [];
  const need = [
    /Strict-Transport-Security:\s*max-age=\d{8,}/,
    /Content-Security-Policy:[^\n]*default-src 'none'/,
    /Content-Security-Policy:[^\n]*frame-ancestors 'none'/,
    /Content-Security-Policy:[^\n]*object-src 'none'/,
    /Content-Security-Policy:[^\n]*require-trusted-types-for 'script'/,
    /X-Content-Type-Options:\s*nosniff/,
    /X-Frame-Options:\s*DENY/,
    /Cross-Origin-Opener-Policy:\s*same-origin/,
    /Cache-Control:[^\n]*no-transform/,
  ];
  for (const re of need) if (!re.test(text)) problems.push(`_headers: missing ${re.source}`);
  const csp = text.match(/Content-Security-Policy:([^\n]*)/)?.[1] ?? "";
  for (const weak of ["'unsafe-inline'", "'unsafe-eval'", "data:", "blob:", " * ", "http:"]) {
    if (csp.includes(weak)) problems.push(`_headers: CSP allows ${weak.trim()}`);
  }
  if (/immutable/.test(text)) problems.push("_headers: immutable caching also caches 404s during deploys");
  return problems;
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

if (import.meta.main) {
  if (!existsSync(DIST)) {
    console.error(`verify-dist: ${DIST}/ not found. Run the build first.`);
    process.exit(1);
  }
  const files = walk(DIST);
  const problems: string[] = [];
  for (const f of files) {
    const rel = relative(DIST, f);
    if (f.endsWith(".html")) problems.push(...checkHtml(readFileSync(f, "utf8"), rel));
    if (f.endsWith(".css")) problems.push(...checkCss(readFileSync(f, "utf8"), rel));
  }
  const headers = join(DIST, "_headers");
  if (existsSync(headers)) problems.push(...checkHeaders(readFileSync(headers, "utf8")));
  else problems.push("_headers missing from build output");

  if (problems.length) {
    console.error(`verify-dist: ${problems.length} problem(s)\n` + problems.map((p) => `  - ${p}`).join("\n"));
    process.exit(1);
  }
  console.log(`verify-dist: OK (${files.length} files checked)`);
}
