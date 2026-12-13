/**
 * Edge guard in front of the static site. It holds no data and runs no app logic
 * (the kit is still assembled entirely in the visitor's browser). It only enforces
 * transport rules that static files can't:
 *   1. HTTP → HTTPS (308, method-preserving), so no page is ever served in plain text.
 *   2. TLS 1.2+ only; older protocols are refused.
 *   3. GET/HEAD only; the site has nothing to POST to.
 * Everything else is served from dist/ with the headers in public/_headers.
 */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  /** Local development only (`wrangler dev --var ALLOW_HTTP:1`). Never set in wrangler.jsonc. */
  ALLOW_HTTP?: string;
}

const MODERN_TLS = new Set(["TLSv1.2", "TLSv1.3"]);

function plain(status: number, body: string, extra: Record<string, string> = {}): Response {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extra,
    },
  });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const isLocal = env.ALLOW_HTTP === "1";

    if (url.protocol === "http:" && !isLocal) {
      url.protocol = "https:";
      return new Response(null, { status: 308, headers: { Location: url.toString(), "Cache-Control": "no-store" } });
    }

    const tls = (request as Request & { cf?: { tlsVersion?: string } }).cf?.tlsVersion;
    if (!isLocal && tls && !MODERN_TLS.has(tls)) {
      return plain(426, "This site requires TLS 1.2 or newer. Please update your browser.", { Upgrade: "TLS/1.2" });
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return plain(405, "Method not allowed.", { Allow: "GET, HEAD" });
    }

    return env.ASSETS.fetch(request);
  },
};
