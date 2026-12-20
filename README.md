# Marketing OS Kit

Static site where visitors answer 4 questions and download a customized `.zip` Marketing OS. Five audiences: local businesses, startups, solo creators, AI infrastructure companies and AI research labs. 100% client-side, no backend, no email gate.

## Develop
```bash
bun install
bun run dev        # http://localhost:4321
bun run test       # manifest + START_HERE unit tests
bun run build      # static output in dist/
```

## How it works
- **`/content/`** is the single source of truth. Folders map 1:1 to folders in the zip. Anything under a `_`-prefixed folder (`_start-here/`) is a build-time partial and never ships.
- **`src/lib/manifest.ts`** holds the assembly rules and the pure `buildManifest(answers, paths)`. `MODULES` decides which folders ship; `FILE_RULES` narrows individual files inside a shipped folder (e.g. `02-get-found/` ships to everyone, but each business type gets its own schema template and playbook). A rule's `as` ships a file under another name, which is how each audience gets its own trend radar preset.
- **Skills** are written once as `<name>-skill.md`. Claude kits ship them as `<name>-skill/SKILL.md`, ready to install, with every reference rewritten to match (`skillRefs` in `manifest.ts`).
- **`src/lib/start-here.ts`** composes `START_HERE.md` from `content/_start-here/`: `ai-tools/setup-<tool>.md`, `bottlenecks/<id>.md`, and `aeo-ax.md`. Partials can use `{{#if folder}}`, `{{#if !folder}}`, or `{{#if business:local}}` (any answer key), joined with `&` when all must be true … `{{/if}}` blocks so copy only mentions files that ship. Blocks don't nest.
- **`src/lib/content-index.ts`** reads `/content` (including dotfiles) at build time; the page embeds it as JSON and `src/lib/zip.ts` zips it in the browser with a lazy-loaded JSZip.

To add a template, drop the file in the right `/content/<module>/` folder (add a `FILE_RULES` entry if only some users should get it), then update the expected lists in `tests/manifest.test.ts`. The tests pin the exact manifest for all 90 answer combinations and fail if any shipped file names a file that isn't in that user's zip.

## Open this in any coding agent

This repo works the same in Google Antigravity, Gemini CLI, Claude Code or any agent that reads
`AGENTS.md`. Nothing here needs a Claude account, and the site makes no AI calls.

- **Instructions:** [AGENTS.md](AGENTS.md) holds everything an agent needs. `CLAUDE.md` is a
  one-line pointer to it.
- **Test command:** `bun install && bun run test`. GitHub Actions run the same on every push.

## Do the skills help?
`evals/` runs every skill against the same request with no skill, and scores both with fixed checks. See [evals/RESULTS.md](evals/RESULTS.md) for results and limits. `bun run evals` rescores the saved outputs; it makes no AI calls.

## Scheduled agents in the AI kits
- **Research Lab:** `research-scout/scout.py` checks arXiv, OpenAlex, Hugging Face and Hacker News every day for work, conversations and possible gaps near the lab's research, and opens an issue when there's something new.
- **AI Infra:** `hf-audit.py` checks an organization's Hugging Face pages every week and opens an issue with ranked fixes.

Both use public APIs and phrase or page rules, with no AI calls. A skill in each kit does the judging, and a person does anything public.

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
