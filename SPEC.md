# Marketing OS Kit — Build Specification

## Objective
Build a fast, static web app (`os.traviszane.com` or `kit.traviszane.com`) where small business owners and startup founders answer 4 questions and immediately download a customized `.zip` Marketing OS Kit—100% client-side, free, with zero email gate.

This project serves two goals:
1. A flagship portfolio piece demonstrating marketing engineering and systems design for senior tech marketing roles.
2. A low-friction, organic intake funnel for occasional freelance/advisory inquiries.

## Tech Stack
- Astro (static output) + Tailwind CSS, deployed to Cloudflare Pages.
- Client-side ZIP generation using `jszip` (no backend, no database, $0 hosting).
- Single source of truth: all kit templates live in `/content/` as Markdown/CSV files and are bundled at build/runtime based on the user's selections.

## Page Structure (Single-Page Editorial App)
1. **Hero:** Sharp headline ("A Marketing OS you'll actually use."), 1-line subhead ("No email gate. Zero AI slop. Answer 4 questions to assemble your No-Code or Builder kit in 30 seconds."), primary CTA scrolling to the configurator.
2. **Interactive 4-Question Configurator:**
   - Q1: Business Type (`Local / Service Business`, `Startup / Tech`, `Solo Creator`)
   - Q2: Technical Setup (`No-Code Kit` — Docs/Sheets + AI Skills, `Builder Kit` — GitHub Repo + Python/Actions)
   - Q3: Primary AI Tool (`Claude`, `ChatGPT`, `Gemini`)
   - Q4: #1 Bottleneck (`Getting Found (SEO/AEO)`, `Consistent Content`, `Product Launches`)
3. **Live Preview & Download:**
   - Dynamically displays the exact file tree that will be included in their `.zip`.
   - Clicking "Download My Kit (.zip)" generates `marketing-os-kit-[type].zip` in the browser, including a dynamically generated `START_HERE.md` tailored to their Q3 AI tool and Q4 bottleneck.
   - Post-download confirmation shows a quiet, non-salesy footer note: *"Built by Travis Zane. Want a custom version wired into your team's stack? [Get in touch]."*
4. **Architecture & Philosophy Section (For Hiring Managers):**
   - Brief, technical breakdown explaining why this uses deterministic code for plumbing, Markdown as a single source of truth, and strict human-in-the-loop approval gates.

## Assembly Logic Rules
- Always include: `01-brand-foundation/`, `03-content-engine/`, `05-customers/`, `07-guardrails/`, and dynamic `START_HERE.md`.
- If Q1 == `Local / Service Business`: include `02-get-found/` (GBP checklist, review scripts, local AEO templates).
- If Q1 == `Startup / Tech`: include `04-launch-kit/` (Launch narrative + announcement rewrite skill).
- If Q2 == `Builder Kit`: include `06-trend-radar/` (Python starter scripts + `config.example.yaml`) and `builder-kit/` (`README.md`, `.github/workflows/weekly-digest.yml`, `.env.example`).
- Inject Q3-specific setup instructions (Claude Project / `SKILL.md`, Custom GPT, or Gemini Gem) into the top of `START_HERE.md`.

## Design Rules
- Clean, editorial, high-contrast typography matching `traviszane.com`.
- Fast mobile experience, zero tracking bloat, zero gimmicks.
- Include unit tests verifying the ZIP manifest generator produces the exact expected file list for at least 4 user combinations.

## Addendum: AI kits (December 2026)
- Q1 gains `AI Infra / Dev Tools` and `AI Research Lab`.
- AI Infra gets everything Startup / Tech gets, plus `08-ai-infra/`.
- Research Lab gets `08-research-lab/` and lab-specific files in `02-get-found/`, and no `04-launch-kit/`.
- Both get their own trend radar preset, shipped as `config.example.yaml`.
- If Q3 == `Claude`, each skill ships as an installable `SKILL.md` folder.
- AI Infra gets a Hugging Face playbook and audit skill. With `Builder Kit`, it also gets `hf-audit.py` and a weekly workflow.
- Research Lab gets a research scout skill and research agenda. With `Builder Kit`, it also gets `research-scout/` and a daily workflow.
- Those two workflows may only read code and open issues.

## Addendum: kits organized by job (December 2026)
This replaces the folder names and assembly rules above.
- Folders are jobs, the same for everyone: `01-foundation`, `02-proof`, `03-get-found`, `04-content`, `05-launch`, `06-signals`, `07-growth`, plus `automation/` and repo files in the Builder Kit. Audiences change what's inside.
- Q1 is "Who is this kit for?": Early Startup, Series A–C Startup, AI Infra / Dev Tools, AI Research Lab, Solo Creator, Local / Service Business.
- `05-launch` ships to startups and AI companies, `06-signals` to Series A–C and AI companies, `07-growth` to Series A–C and AI Infra.
- Public numbers live in `02-proof/claims-register.csv`. In the Builder Kit, `claims-check.py` fails pull requests that break it.
- Growth plans are tested by `plan-check.py`. Page demos must show real tool output.
- `src/lib/manifest.ts` is the exact, tested source of these rules.
