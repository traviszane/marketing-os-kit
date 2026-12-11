# AGENTS.md

The single source of instructions for any coding agent (Google Antigravity, Gemini CLI, Claude
Code and others). `CLAUDE.md` only points here.

## What this project is

Marketing OS Kit: a static Astro site at https://kit.traviszane.com where visitors answer 4
questions and download a customized `.zip` Marketing OS. 100% client-side: no backend, no
database, no email gate, no AI calls at runtime. The full product spec is in `SPEC.md`.

## How to run

Needs [Bun](https://bun.sh).

```bash
bun install
bun run test       # the one test command: manifest + START_HERE unit tests (vitest)
bun run dev        # http://localhost:4321
bun run build      # static output in dist/
```

`bun run deploy` builds and uploads to Cloudflare. Only run it when the owner asks.

## Folder map

| Path | What it holds |
|---|---|
| `content/` | Single source of truth for the zip. Folders map 1:1 to folders in the zip. `_`-prefixed folders (`_start-here/`) are build-time partials and never ship. |
| `src/lib/manifest.ts` | Assembly rules and the pure `buildManifest(answers, paths)`. `MODULES` picks folders; `FILE_RULES` narrows files inside a shipped folder. |
| `src/lib/start-here.ts` | Builds `START_HERE.md` from `content/_start-here/` partials (`{{#if ...}}` blocks, no nesting). |
| `src/lib/content-index.ts` | Reads `content/` (dotfiles included) at build time. |
| `src/lib/zip.ts` | Zips the embedded content in the browser with lazy-loaded JSZip. |
| `src/lib/config.ts` | The 4 questions and their answers. |
| `src/pages/index.astro`, `src/scripts/app.ts`, `src/styles/` | The page. |
| `tests/manifest.test.ts` | Pins the exact manifest for all answer combinations. |
| `public/_headers` | Strict CSP and caching rules. |
| `wrangler.jsonc` | Cloudflare static-assets Worker config. |

## Rules

1. Run `bun run test` before you call a change done.
2. To add a template: put the file in the right `content/<module>/` folder, add a `FILE_RULES`
   entry if only some users should get it, then update the expected lists in
   `tests/manifest.test.ts`. The tests fail if a shipped file names a file that isn't in that
   user's zip.
3. Keep it static and client-side. No backend, tracking, email gate or runtime AI calls.
4. Don't add an `immutable` cache rule for `/_astro/*` in `public/_headers`: it would also cache
   404s from the seconds before new assets propagate.
5. Secrets never go in the repo. Cloudflare credentials stay in the owner's local wrangler login.

## GitHub Actions

- `test.yml`: `bun install` and `bun run test` on every push and pull request.
