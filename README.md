# Marketing OS Kit

Static site where visitors answer 4 questions and download a customized `.zip` Marketing OS. Six audiences: early startups, Series A–C startups, AI infrastructure companies, AI research labs, solo creators and local businesses. 100% client-side, no backend, no email gate.

## Develop
```bash
bun install
bun run dev        # http://localhost:4321
bun run test       # manifest + START_HERE unit tests
bun run build      # static output in dist/
bun run smoke      # builds, unzips and uses every kit (add --online to run its workflows live)
```

## How it works
- **`/content/`** is the single source of truth. Folders are jobs (foundation, proof, get found, content, launch, signals, growth), so every audience gets the same map. `root/` ships at the top of the zip. Anything under a `_`-prefixed folder (`_start-here/`) is a build-time partial and never ships.
- **`src/lib/manifest.ts`** holds the assembly rules and the pure `buildManifest(answers, paths)`. `MODULES` decides which folders ship; `FILE_RULES` narrows individual files inside a shipped folder (e.g. `03-get-found/` ships to everyone, but each audience gets its own schema template and playbook). A rule's `as` ships a file under another name, which is how each audience gets its own launch example, scout and trend radar preset.
- **Skills** are written once as `<name>-skill.md`. Claude kits ship them as `<name>-skill/SKILL.md`, ready to install, with every reference rewritten to match (`skillRefs` in `manifest.ts`).
- **`src/lib/start-here.ts`** composes `START_HERE.md` from `content/_start-here/`: `quick-look.md`, `ai-tools/setup-<tool>.md`, `bottlenecks/<id>.md`, `aeo-ax.md` and `keep-running.md`. Partials and shipped Markdown can use `{{#if folder}}`, `{{#if !folder}}`, or `{{#if business:local}}` (any answer key), joined with `&` when all must be true … `{{/if}}` blocks so copy only mentions files that ship. Blocks don't nest.
- **`src/lib/content-index.ts`** reads `/content` (including dotfiles) at build time; the page embeds it as JSON and `src/lib/zip.ts` zips it in the browser with a lazy-loaded JSZip.

To add a template, drop the file in the right `/content/<module>/` folder (add a `FILE_RULES` entry if only some users should get it), then update the expected lists in `tests/manifest.test.ts`. The tests pin the exact manifest for all 108 answer combinations and fail if any shipped file names a file that isn't in that user's zip.

**Shareable links:** `/?for=infra&setup=builder&ai=claude&focus=getting-found` opens the page with those answers picked (`src/lib/share.ts`). Any subset works.

## Open this in any coding agent

This repo works the same in Google Antigravity, Gemini CLI, Claude Code or any agent that reads
`AGENTS.md`. Nothing here needs a Claude account, and the site makes no AI calls.

- **Instructions:** [AGENTS.md](AGENTS.md) holds everything an agent needs. `CLAUDE.md` is a
  one-line pointer to it.
- **Test command:** `bun install && bun run test`. GitHub Actions run the same on every push.

## Do the skills help?
`evals/` compares each skill with the same request and no skill, using fixed checks. Eleven of the 18 skills have been run; the other seven have requests and checks waiting. See [evals/RESULTS.md](evals/RESULTS.md) for results and limits. `bun run evals` rescores the saved outputs; it makes no AI calls.

## The tools inside the Builder Kit
All plain Python in `content/automation/`, with public APIs or local files and no AI calls. A skill does the judging, and a person does anything public.

| Tool | What it does | Kits |
| --- | --- | --- |
| `kit.py` | Sets the kit up, installs the skills and reports what's left to do | All |
| `claims-check.py` | Fails a pull request when a public number has no approved evidence, has expired or lost its conditions | Startups, AI |
| `plan-check.py` | Tests a growth target against pipeline, sales cycle and sales capacity | Series A–C, AI Infra |
| `scout/` | Daily: finds people stuck on the problems you solve (GitHub, Hacker News, Hugging Face), or new papers and gaps for labs | Series A–C, AI |
| `hf-audit.py` | Weekly: ranks fixes for an organization's Hugging Face pages | AI Infra |
| `trend-radar/`, `site-audit.py` | Weekly: scored industry news and a site audit for search engines and AI agents | All |

## Deploy (Cloudflare)
- `bun run deploy` builds, runs the security gate (`scripts/verify-dist.ts`), then deploys. Config: `wrangler.jsonc`.
- Live only at https://kit.traviszane.com (no `workers.dev` copy, no preview URLs).
- `worker/index.ts` is a tiny edge guard in front of the static files: HTTP → HTTPS, TLS 1.2+ only, GET/HEAD only. The kit is still assembled entirely in the visitor's browser.
- Local preview with the real Worker and headers: `bunx wrangler dev --local --var ALLOW_HTTP:1` (that variable is dev-only; tests fail if it appears in `wrangler.jsonc`).

## Security
- `public/_headers`: HSTS, a strict CSP (`default-src 'none'`, no inline code, Trusted Types), clickjacking and cross-origin isolation headers, and `no-transform` so edge features can't inject scripts. Don't add an `immutable` cache rule for `/_astro/*`; it would also cache 404s from the seconds before new assets propagate.
- `tests/security.test.ts` pins all of the above, plus the Worker's behavior, pinned GitHub Action SHAs, and the kit scripts' input handling. `scripts/verify-dist.ts` re-checks the built HTML/CSS on every deploy.
- The downloadable Python scripts treat feeds and websites as hostile input: http(s) only, size caps, `defusedxml`, and Markdown-escaped output.

## License
MIT. See [LICENSE](LICENSE).
