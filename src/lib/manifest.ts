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
  /** Human-readable rule, shown in the site's assembly-rules table. */
  when: string;
  description: string;
  include: Rule;
}

const always: Rule = () => true;
const local: Rule = (a) => a.business === "local";
const startup: Rule = (a) => a.business === "startup";
const infra: Rule = (a) => a.business === "infra";
const lab: Rule = (a) => a.business === "lab";
/** AI infra companies are software startups too, so they get the startup files plus their own. */
const software: Rule = (a) => startup(a) || infra(a);
const creator: Rule = (a) => a.business === "creator";
const builder: Rule = (a) => a.setup === "builder";

/** Folder rules. Order here is the order modules are described in START_HERE. */
export const MODULES: ModuleRule[] = [
  { folder: "01-brand-foundation", when: "Always", include: always,
    description: "Positioning worksheet, voice guide, and the voice-enforcer skill every other skill depends on." },
  { folder: "02-get-found", when: "Always · files vary", include: always,
    description: "AEO + AX: answer-page skill and template, agent-readiness checklist, llms.txt template, AI visibility tracker, plus the schema and playbook for your business type." },
  { folder: "03-content-engine", when: "Always", include: always,
    description: "Idea-to-draft and 1-to-5 repurposer skills, plus a content calendar (CSV → Sheets)." },
  { folder: "04-launch-kit", when: "Startup · AI Infra", include: software,
    description: "Launch narrative worksheet and the announcement rewrite skill." },
  { folder: "05-customers", when: "Always", include: always,
    description: "Newsletter + proof template and a customer proof log (CSV → Sheets)." },
  { folder: "06-trend-radar", when: "Builder Kit", include: builder,
    description: "Python collector + classifier, config.example.yaml. Deterministic keyword scoring." },
  { folder: "07-guardrails", when: "Always", include: always,
    description: "One-page AI use policy and the human-in-the-loop approval checklist." },
  { folder: "08-ai-infra", when: "AI Infra", include: infra,
    description: "Benchmark claim checker, technical launch, quickstart review and Hugging Face audit skills, a Hugging Face playbook, benchmark card, technical comparison template, and one launch worked start to finish." },
  { folder: "08-research-lab", when: "Research Lab", include: lab,
    description: "Research scout, claims ledger, paper explainer and model release skills, research agenda, evaluation template, release checklist, and one paper worked from abstract to public post." },
  { folder: "builder-kit", when: "Builder Kit", include: builder,
    description: "Repo README, .env.example, and a weekly GitHub Action that opens a review PR with the trend digest and site audit. AI kits add a second scheduled Action." },
];

export interface FileRule {
  path: string;
  /** Ship under this path instead, so each audience's preset lands where the docs and scripts expect it. */
  as?: string;
  when: string;
  include: Rule;
}

/**
 * File-level rules inside an included folder. A file listed here ships only when its
 * rule passes; any file not listed ships whenever its folder does.
 */
export const FILE_RULES: FileRule[] = [
  { path: "02-get-found/gbp-ai-search-checklist.md", when: "Local / Service", include: local },
  { path: "02-get-found/review-request-scripts.md", when: "Local / Service", include: local },
  { path: "02-get-found/schema-local-business.json", when: "Local / Service", include: local },
  { path: "02-get-found/startup-aeo-ax-playbook.md", when: "Startup · AI Infra", include: software },
  { path: "02-get-found/comparison-page-template.md", when: "Startup · AI Infra", include: software },
  { path: "02-get-found/schema-software-application.json", when: "Startup · AI Infra", include: software },
  { path: "02-get-found/creator-entity-checklist.md", when: "Solo Creator", include: creator },
  { path: "02-get-found/schema-person.json", when: "Solo Creator", include: creator },
  { path: "02-get-found/lab-discoverability-checklist.md", when: "Research Lab", include: lab },
  { path: "02-get-found/schema-research-article.json", when: "Research Lab", include: lab },
  { path: "06-trend-radar/config.example.yaml", when: "Other business types", include: (a) => !infra(a) && !lab(a) },
  { path: "06-trend-radar/config.ai-infra.yaml", as: "06-trend-radar/config.example.yaml", when: "AI Infra", include: infra },
  { path: "06-trend-radar/config.research-lab.yaml", as: "06-trend-radar/config.example.yaml", when: "Research Lab", include: lab },
  { path: "08-ai-infra/hf-audit.py", when: "AI Infra · Builder Kit", include: (a) => infra(a) && builder(a) },
  { path: "builder-kit/.github/workflows/weekly-hf-audit.yml", when: "AI Infra · Builder Kit", include: infra },
  { path: "08-research-lab/research-scout/README.md", when: "Research Lab · Builder Kit", include: (a) => lab(a) && builder(a) },
  { path: "08-research-lab/research-scout/scout.py", when: "Research Lab · Builder Kit", include: (a) => lab(a) && builder(a) },
  { path: "08-research-lab/research-scout/scout.example.yaml", when: "Research Lab · Builder Kit", include: (a) => lab(a) && builder(a) },
  { path: "builder-kit/.github/workflows/daily-research-scout.yml", when: "Research Lab · Builder Kit", include: lab },
  { path: "02-get-found/ax-site-audit.py", when: "Builder Kit", include: builder },
];

const FILE_RULE_BY_PATH = new Map(FILE_RULES.map((r) => [r.path, r]));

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
  const folders = selectedFolders(answers);
  const entries: KitEntry[] = [];
  for (const source of contentPaths) {
    if (isPartial(source) || !folders.has(source.split("/")[0])) continue;
    const rule = FILE_RULE_BY_PATH.get(source);
    if (rule && !rule.include(answers)) continue;
    entries.push({ path: skillRefs(rule?.as ?? source, answers), source });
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
