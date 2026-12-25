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
bun run test       # the one test command: manifest, START_HERE and security tests (vitest)
bun run smoke      # builds, unzips and uses every kit; --online also runs its workflows live
bun run dev        # http://localhost:4321
bun run build      # static output in dist/
```

`bun run deploy` builds, runs the security gate (`scripts/verify-dist.ts`) and uploads to
Cloudflare. Only run it when the owner asks.

## Folder map

| Path | What it holds |
|---|---|
| `content/` | Single source of truth for the zip. Folders are jobs and keep their names in the zip, except `root/`, which ships at the top level. `_`-prefixed folders (`_start-here/`) are build-time partials and never ship. |
| `src/lib/manifest.ts` | Assembly rules and the pure `buildManifest(answers, paths)`. `MODULES` picks folders; `FILE_RULES` narrows files inside a shipped folder. |
| `src/lib/start-here.ts` | Builds `START_HERE.md` from `content/_start-here/` partials (`{{#if ...}}` blocks; join conditions with `&`, no nesting). |
| `src/lib/content-index.ts` | Reads `content/` (dotfiles included) at build time. |
| `src/lib/zip.ts` | Zips the embedded content in the browser with lazy-loaded JSZip. |
| `src/lib/config.ts` | The 4 questions and their answers. |
| `src/pages/index.astro`, `src/scripts/app.ts`, `src/styles/` | The page. |
| `src/lib/share.ts` | Links that preselect answers (`/?for=infra`). |
| `src/data/claims-check-output.txt` | Real tool output shown on the page. A test reruns the tool and compares. |
| `content/01-foundation/` … `07-growth/` | The kit itself. Audience versions sit side by side (`README.infra.md`, `example-lab/`, `scout.scaleup.yaml`) and ship under one common name. |
| `content/automation/` | Builder Kit Python: `kit.py`, `claims-check.py`, `plan-check.py`, `scout/`, `hf-audit.py`, `site-audit.py`, `trend-radar/`. |
| `content/root/` | Builder Kit repo files: README, AGENTS.md, workflows, `.env.example`. |
| `scripts/smoke.ts` | End-to-end test on real zips. |
| `evals/` | Skill evaluations: requests in `cases/`, checks in `cases.ts`, saved outputs, and `RESULTS.md`. Cases without outputs are listed as not run. `bun run evals` rescores them. |
| `tests/manifest.test.ts` | Pins the exact manifest for all answer combinations. |
| `tests/security.test.ts` | Pins headers, the edge Worker's behavior, the deploy gate, pinned Action SHAs and the kit scripts' input handling. |
| `public/_headers` | Security headers (HSTS, strict CSP with Trusted Types, COOP/COEP/CORP, `no-transform`) and caching. |
| `scripts/verify-dist.ts` | Post-build security gate: fails on inline code, external loads, insecure links or weakened headers. |
| `worker/index.ts` | Tiny edge guard in front of the static files: HTTP → HTTPS, TLS 1.2+, GET/HEAD only. |
| `wrangler.jsonc` | Cloudflare Worker config: custom domain only, no `workers.dev` or preview URLs. |

## Rules

1. Run `bun run test` before you call a change done.
2. To add a template: put the file in the right `content/<module>/` folder, add a `FILE_RULES`
   entry if only some users should get it, then update the expected lists in
   `tests/manifest.test.ts`. The tests fail if a shipped file names a file that isn't in that
   user's zip.
   Skills are named `<name>-skill.md` and need `name` and `description` frontmatter, an `## Output`
   section and the standard review line. Refer to them by that file name; Claude kits rewrite it.
   Examples must be labeled fictional, with arithmetic that checks out.
3. Keep it static and client-side. No backend, tracking, email gate or runtime AI calls.
   `worker/index.ts` is the one exception and stays a transport guard only: no app logic, no data,
   no storage, no third-party calls.
4. Don't weaken `public/_headers`. No `'unsafe-inline'`, `'unsafe-eval'`, `data:` or third-party
   origins in the CSP, and no inline scripts, `style=` attributes or `innerHTML` in the page.
   `tests/security.test.ts` and `scripts/verify-dist.ts` enforce this.
5. Pin every GitHub Action to a full commit SHA with the tag in a comment.
6. Don't add an `immutable` cache rule for `/_astro/*` in `public/_headers`: it would also cache
   404s from the seconds before new assets propagate.
7. Secrets never go in the repo. Cloudflare credentials stay in the owner's local wrangler login.

## GitHub Actions

- `test.yml`: `bun install`, `bun run test`, `bun run smoke`, `bun run build` and `bun run verify:dist` on every push
  and pull request, with a read-only token.

## Status (2026-12-25)

Live: folders organized by job, the Series A–C kit (`07-growth/`, plan check), the claims register and
check, scouts for Series A–C and AI Infra, `kit.py`, shareable links and the "See it work" section.

Tested: every kit's setup and tools on real zips, and every workflow's own `run:` steps against live
sources with a stand-in for `gh`.

All 18 skills have been evaluated (`evals/RESULTS.md`).

The AI Infra Builder Kit's four workflows ran on GitHub on 2026-12-25, in the private repo
`marketing-os-kit-test` (its workflows are now disabled). A false claim was blocked and the corrected
draft passed.

Not yet tested: installing the skills in the Claude app, and the Research Lab and Series A–C workflows on
GitHub itself (they use the same files with different settings).

GitHub's issue search ignores `OR` groups unless `advanced_search=true` is set, with no error. The scout
depends on it to find people who are stuck instead of teams' own to-do lists.

Two findings worth keeping: the Hub's `repoOwner.isParticipating` stays false when staff reply from
personal accounts, so the audit counts replies instead; and an organization's profile page is a
Space that listings leave out, so it has to be requested by name.
