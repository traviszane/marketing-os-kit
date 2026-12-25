# Work in progress: branch `kit-structure` (delete this file when done)

Goal: kits organized by job, robust enough to impress founders and teams at AI and Series A–C companies.
Don't push or deploy without the owner's OK.

## Layout (paths in the zip)
01-foundation · 02-proof · 03-get-found · 04-content · 05-launch · 06-signals (infra, lab) · 07-growth (funded startups and infra) ·
automation (builder: trend-radar/, scout/, site-audit.py, hf-audit.py, claims-check.py, kit.py) · root/ ships at the zip's top level (README, AGENTS.md, .github, .env.example, .gitignore).
Audience variants: `README.infra.md`/`README.lab.md`, `example-infra/`/`example-lab/`, `scout.<audience>.yaml` ship under a common name.

## Steps
Done: file moves, claims-check.py, registers, rejected drafts, 07-growth + plan-check.py, scout for infra and scaleup (GitHub issues source),
demand-scout-skill, funding-announcement-skill, kit.py, AGENTS.md, workflows, manifest/config/start-here/zip rules, tests rewritten (108 combinations).
Left:
1. Make the whole test suite pass (`bun run test`), then `bun run build` and `bun run verify:dist`.
2. Page: assembly table and copy for the new folders ("root" shows as a folder, six Q1 options), a claims-check demo, a `?for=infra` link that preselects a kit,
   and replace the "For hiring managers" label. Update public/llms.txt.
3. Run scout.infra.yaml and scout.scaleup.yaml live (never run yet). Run kit.py setup/doctor in an unzipped kit (never run yet).
4. Smoke test: build real zips for all six audiences, run every workflow `run:` step with a stubbed `gh`; add the offline part to CI.
5. Evals for research-scout, hugging-face-audit, demand-scout, icp-evidence, win-loss, board-update, funding-announcement (include a prompt-injection case).
6. Read each START_HERE as a new user. Update README, AGENTS, SPEC, evals docs. Delete this file. Commit. Ask before pushing or deploying.
