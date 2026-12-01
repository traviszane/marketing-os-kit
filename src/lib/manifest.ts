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

export interface ModuleRule {
  folder: string;
  description: string;
  include: (a: Partial<KitAnswers>) => boolean;
}

/** Assembly rules. Order here is the order modules are described in START_HERE. */
export const MODULES: ModuleRule[] = [
  { folder: "01-brand-foundation", description: "Positioning worksheet, voice guide, and the voice-enforcer skill every other skill depends on.", include: () => true },
  { folder: "02-get-found", description: "Google Business Profile checklist, review request scripts, and an AEO article/FAQ template.", include: (a) => a.business === "local" },
  { folder: "03-content-engine", description: "Idea-to-draft and 1-to-5 repurposer skills, plus a content calendar (CSV → Sheets).", include: () => true },
  { folder: "04-launch-kit", description: "Launch narrative worksheet and the announcement rewrite skill.", include: (a) => a.business === "startup" },
  { folder: "05-customers", description: "Newsletter + proof template and a customer proof log (CSV → Sheets).", include: () => true },
  { folder: "06-trend-radar", description: "Python collector + classifier, config.example.yaml. Deterministic keyword scoring.", include: (a) => a.setup === "builder" },
  { folder: "07-guardrails", description: "One-page AI use policy and the human-in-the-loop approval checklist.", include: () => true },
  { folder: "builder-kit", description: "Repo README, .env.example, and a weekly GitHub Action that opens a draft-digest PR for review.", include: (a) => a.setup === "builder" },
];

export function selectModules(answers: Partial<KitAnswers>): ModuleRule[] {
  return MODULES.filter((m) => m.include(answers));
}

export function selectedFolders(answers: Partial<KitAnswers>): Set<string> {
  return new Set(selectModules(answers).map((m) => m.folder));
}

/**
 * Returns the exact, sorted list of file paths that will be written to the zip.
 * `contentPaths` are paths relative to /content (e.g. "01-brand-foundation/voice-skill.md").
 */
export function buildManifest(answers: Partial<KitAnswers>, contentPaths: string[]): string[] {
  const folders = selectedFolders(answers);
  const files = contentPaths.filter((p) => !isPartial(p) && folders.has(p.split("/")[0]));
  return [START_HERE, ...files.sort(comparePaths)];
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
