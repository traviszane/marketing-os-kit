# Marketing OS Kit

Static site where visitors answer 4 questions and download a customized `.zip` Marketing OS. 100% client-side, no backend, no email gate.

## Develop
```bash
bun install
bun run dev        # http://localhost:4321
bun run test       # manifest + START_HERE unit tests
bun run build      # static output in dist/
```

## How it works
- **`/content/`** is the single source of truth. Folders map 1:1 to folders in the zip. Anything under a `_`-prefixed folder (`_start-here/`) is a build-time partial and never ships.
- **`src/lib/manifest.ts`** holds the assembly rules and the pure `buildManifest(answers, paths)`. `MODULES` decides which folders ship; `FILE_RULES` narrows individual files inside a shipped folder (e.g. `02-get-found/` ships to everyone, but each business type gets its own schema template and playbook).
- **`src/lib/start-here.ts`** composes `START_HERE.md` from `content/_start-here/`: `ai-tools/setup-<tool>.md`, `bottlenecks/<id>.md`, and `aeo-ax.md`. Partials can use `{{#if folder}}`, `{{#if !folder}}`, or `{{#if business:local}}` (any answer key) … `{{/if}}` blocks so copy only mentions files that ship. Blocks don't nest.
- **`src/lib/content-index.ts`** reads `/content` (including dotfiles) at build time; the page embeds it as JSON and `src/lib/zip.ts` zips it in the browser with a lazy-loaded JSZip.

To add a template, drop the file in the right `/content/<module>/` folder (add a `FILE_RULES` entry if only some users should get it), then update the expected lists in `tests/manifest.test.ts`. The tests pin the exact manifest for all 54 answer combinations and fail if any shipped file names a file that isn't in that user's zip.

## Open this in any coding agent

This repo works the same in Google Antigravity, Gemini CLI, Claude Code or any agent that reads
`AGENTS.md`. Nothing here needs a Claude account, and the site makes no AI calls.

- **Instructions:** [AGENTS.md](AGENTS.md) holds everything an agent needs. `CLAUDE.md` is a
  one-line pointer to it.
- **Test command:** `bun install && bun run test`. GitHub Actions run the same on every push.

## Deploy (Cloudflare)
- `bun run deploy` builds and uploads `dist/` as a static-assets-only Worker (Cloudflare Pages now runs on Workers). Config: `wrangler.jsonc`.
- Live at https://kit.traviszane.com (custom domain set in `wrangler.jsonc`) and https://marketing-os-kit.traviszane.workers.dev.
- `public/_headers` sets a strict CSP. Assets use Cloudflare's default revalidation; don't add an `immutable` rule for `/_astro/*`, because it would also cache 404s from the few seconds before new assets propagate.
