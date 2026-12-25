/**
 * ZIP manifest generator.
 *
 * Pure function of (answers, list of template paths) -> exact list of files in the zip.
 * No I/O, no randomness, no dates: the same answers always produce the same manifest.
 */

import type { KitAnswers } from "./config";

export const START_HERE = "START_HERE.md";

/** Folders under /content that start with "_" are build-time partials, never shipped. */
export const isPartial = (path: string) => path.split("/").some((seg) => seg.startsWith("_"));

type Rule = (a: Partial<KitAnswers>) => boolean;

export interface ModuleRule {
  folder: string;
  /** Its files ship at the top of the zip instead of in a folder. */
  topLevel?: boolean;
  /** Human-readable rule, shown in the site's assembly-rules table. */
  when: string;
  description: string;
  include: Rule;
}

const always: Rule = () => true;
const is = (...types: KitAnswers["business"][]): Rule => (a) => a.business !== undefined && types.includes(a.business);
const builder: Rule = (a) => a.setup === "builder";
const local = is("local");
const creator = is("creator");
const infra = is("infra");
const lab = is("lab");
/** Companies that sell software. AI infra and Series A–C kits build on the startup files. */
const software = is("startup", "scaleup", "infra");
/** Teams with a plan, a board and a sales team. */
const growth = is("scaleup", "infra");
/** Audiences whose public numbers get checked by strangers. */
const claims = is("startup", "scaleup", "infra", "lab");
const signals = is("scaleup", "infra", "lab");

/** Folders are jobs, in the order you'd do them. Audiences change what's inside, not where things live. */
export const MODULES: ModuleRule[] = [
  { folder: "01-foundation", when: "Always", include: always,
    description: "Who you're for, how you sound, and the rules AI has to follow. Every skill depends on it." },
  { folder: "02-proof", when: "Always · files vary", include: always,
    description: "What you can truthfully say, and the evidence behind it." },
  { folder: "03-get-found", when: "Always · files vary", include: always,
    description: "Being found, quoted accurately and usable by search engines, AI answers and AI agents." },
  { folder: "04-content", when: "Always · files vary", include: always,
    description: "Turning ideas, transcripts and research into posts, newsletters and a calendar." },
  { folder: "05-launch", when: "Startups · AI", include: claims,
    description: "Announcements people can evaluate and act on." },
  { folder: "06-signals", when: "Series A–C · AI", include: signals,
    description: "Finding the conversations, questions and gaps worth your time each day." },
  { folder: "07-growth", when: "Series A–C · AI Infra", include: growth,
    description: "What marketing has to prove at Series A, B and C: customer evidence, plan, experiments, board and team." },
  { folder: "automation", when: "Builder Kit", include: builder,
    description: "Python tools with no AI calls. `kit.py` sets everything up and checks it." },
  { folder: "root", topLevel: true, when: "Builder Kit", include: builder,
    description: "Repo files: README, instructions for coding agents, and GitHub workflows that are ready to run." },
];

export interface FileRule {
  /** A file, or a folder ending in "/". The most specific rule wins. */
  path: string;
  /** Ship under this path instead, so each audience's version lands where the docs and scripts expect it. */
  as?: string;
  when: string;
  include: Rule;
}

/**
 * Rules inside an included folder. A file with a rule ships only when it passes;
 * any file without one ships whenever its folder does.
 */
export const FILE_RULES: FileRule[] = [
  { path: "02-proof/claims-register.csv", when: "Startups · AI", include: claims },
  { path: "02-proof/benchmark-card-template.md", when: "AI Infra", include: infra },
  { path: "02-proof/benchmark-claim-skill.md", when: "AI Infra", include: infra },
  { path: "02-proof/claims-ledger-skill.md", when: "Research Lab", include: lab },
  { path: "02-proof/eval-reporting-template.md", when: "Research Lab", include: lab },
  { path: "03-get-found/gbp-ai-search-checklist.md", when: "Local / Service", include: local },
  { path: "03-get-found/review-request-scripts.md", when: "Local / Service", include: local },
  { path: "03-get-found/schema-local-business.json", when: "Local / Service", include: local },
  { path: "03-get-found/startup-aeo-ax-playbook.md", when: "Startups · AI Infra", include: software },
  { path: "03-get-found/comparison-page-template.md", when: "Startups · AI Infra", include: software },
  { path: "03-get-found/schema-software-application.json", when: "Startups · AI Infra", include: software },
  { path: "03-get-found/technical-comparison-template.md", when: "AI Infra", include: infra },
  { path: "03-get-found/hugging-face-playbook.md", when: "AI Infra", include: infra },
  { path: "03-get-found/hugging-face-audit-skill.md", when: "AI Infra", include: infra },
  { path: "03-get-found/creator-entity-checklist.md", when: "Solo Creator", include: creator },
  { path: "03-get-found/schema-person.json", when: "Solo Creator", include: creator },
  { path: "03-get-found/lab-discoverability-checklist.md", when: "Research Lab", include: lab },
  { path: "03-get-found/schema-research-article.json", when: "Research Lab", include: lab },
  { path: "04-content/paper-explainer-skill.md", when: "Research Lab", include: lab },
  { path: "05-launch/launch-narrative-worksheet.md", when: "Startups · AI Infra", include: software },
  { path: "05-launch/announcement-rewrite-skill.md", when: "Startups · AI Infra", include: software },
  { path: "05-launch/funding-announcement-skill.md", when: "Startups · AI Infra", include: software },
  { path: "05-launch/README.infra.md", as: "05-launch/README.md", when: "AI Infra", include: infra },
  { path: "05-launch/example-infra/", as: "05-launch/example/", when: "AI Infra", include: infra },
  { path: "05-launch/technical-launch-skill.md", when: "AI Infra", include: infra },
  { path: "05-launch/quickstart-review-skill.md", when: "AI Infra", include: infra },
  { path: "05-launch/README.lab.md", as: "05-launch/README.md", when: "Research Lab", include: lab },
  { path: "05-launch/example-lab/", as: "05-launch/example/", when: "Research Lab", include: lab },
  { path: "05-launch/model-release-skill.md", when: "Research Lab", include: lab },
  { path: "05-launch/release-readiness-checklist.md", when: "Research Lab", include: lab },
  { path: "06-signals/demand-scout-skill.md", when: "Series A–C · AI Infra", include: growth },
  { path: "06-signals/research-agenda-template.md", when: "Research Lab", include: lab },
  { path: "06-signals/research-scout-skill.md", when: "Research Lab", include: lab },
  { path: "automation/claims-check.py", when: "Startups · AI", include: claims },
  { path: "automation/plan-check.py", when: "Series A–C · AI Infra", include: growth },
  { path: "automation/hf-audit.py", when: "AI Infra", include: infra },
  { path: "automation/scout/", when: "Series A–C · AI", include: signals },
  { path: "automation/scout/scout.scaleup.yaml", as: "automation/scout/scout.example.yaml", when: "Series A–C", include: is("scaleup") },
  { path: "automation/scout/scout.infra.yaml", as: "automation/scout/scout.example.yaml", when: "AI Infra", include: infra },
  { path: "automation/scout/scout.lab.yaml", as: "automation/scout/scout.example.yaml", when: "Research Lab", include: lab },
  { path: "automation/trend-radar/config.example.yaml", when: "Other business types", include: (a) => !infra(a) && !lab(a) },
  { path: "automation/trend-radar/config.ai-infra.yaml", as: "automation/trend-radar/config.example.yaml", when: "AI Infra", include: infra },
  { path: "automation/trend-radar/config.research-lab.yaml", as: "automation/trend-radar/config.example.yaml", when: "Research Lab", include: lab },
  { path: "root/drafts/", when: "Startups · AI", include: claims },
  { path: "root/.github/workflows/claims-check.yml", when: "Startups · AI", include: claims },
  { path: "root/.github/workflows/daily-scout.yml", when: "Series A–C · AI", include: signals },
  { path: "root/.github/workflows/weekly-hf-audit.yml", when: "AI Infra", include: infra },
];

/** Most specific rule for a path: an exact match, else the longest matching folder. */
function ruleFor(path: string): FileRule | undefined {
  return FILE_RULES.filter((r) => r.path === path || (r.path.endsWith("/") && path.startsWith(r.path)))
    .sort((x, y) => y.path.length - x.path.length)[0];
}

export function selectModules(answers: Partial<KitAnswers>): ModuleRule[] {
  return MODULES.filter((m) => m.include(answers));
}

export function selectedFolders(answers: Partial<KitAnswers>): Set<string> {
  return new Set(selectModules(answers).map((m) => m.folder));
}

/**
 * Claude loads a skill from `<name>/SKILL.md`; ChatGPT and Gemini need distinct file names.
 * The source is one `<name>-skill.md` per skill. Claude kits get the folder form, and every
 * reference inside the kit is rewritten to match, so nobody has to rename files by hand.
 */
export function skillRefs(text: string, answers: Partial<KitAnswers>): string {
  return answers.ai === "claude" ? text.replace(/([\w-]+-skill)\.md\b/g, "$1/SKILL.md") : text;
}

export interface KitEntry {
  /** Path inside the zip. */
  path: string;
  /** Path under /content, or START_HERE, which is generated. */
  source: string;
}

/** Which source file becomes which file in the zip, sorted by zip path. */
export function buildEntries(answers: Partial<KitAnswers>, contentPaths: string[]): KitEntry[] {
  const modules = new Map(selectModules(answers).map((m) => [m.folder, m]));
  const entries: KitEntry[] = [];
  for (const source of contentPaths) {
    const module = modules.get(source.split("/")[0]);
    if (isPartial(source) || !module) continue;
    const rule = ruleFor(source);
    if (rule && !rule.include(answers)) continue;
    let path = rule?.as ? source.replace(rule.path, rule.as) : source;
    if (module.topLevel) path = path.slice(module.folder.length + 1);
    entries.push({ path: skillRefs(path, answers), source });
  }
  return [{ path: START_HERE, source: START_HERE }, ...entries.sort((a, b) => comparePaths(a.path, b.path))];
}

/**
 * Returns the exact, sorted list of file paths that will be written to the zip.
 * `contentPaths` are paths relative to /content (e.g. "01-brand-foundation/voice-skill.md").
 */
export function buildManifest(answers: Partial<KitAnswers>, contentPaths: string[]): string[] {
  return buildEntries(answers, contentPaths).map((e) => e.path);
}

/** Stable, locale-independent ordering so manifests are identical across machines. */
export function comparePaths(a: string, b: string): number {
  return a < b ? -1 : a > b ? 1 : 0;
}

export function zipBaseName(answers: Pick<KitAnswers, "business" | "setup">): string {
  return `marketing-os-kit-${answers.business}-${answers.setup}`;
}

export function zipFileName(answers: Pick<KitAnswers, "business" | "setup">): string {
  return `${zipBaseName(answers)}.zip`;
}
