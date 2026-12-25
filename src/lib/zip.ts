/** Browser-side kit assembly. JSZip is loaded on demand so it never blocks first paint. */

import type { KitAnswers } from "./config";
import { buildEntries, selectedFolders, skillRefs, START_HERE, zipBaseName } from "./manifest";
import { applyConditionals, renderStartHere } from "./start-here";

/** Shipped Markdown can use the same {{#if}} blocks as START_HERE. Other files are never touched. */
const CONDITIONAL = /\{\{#if [^}]+\}\}/;

export interface KitFile {
  path: string;
  text: string;
}

/** Pure: resolves every manifest entry to its text. Shared by the zip builder and tests. */
export function assembleKit(answers: KitAnswers, content: Record<string, string>): KitFile[] {
  const folders = selectedFolders(answers);
  return buildEntries(answers, Object.keys(content)).map(({ path, source }) => ({
    path,
    text: source === START_HERE ? renderStartHere(answers, content) : skillRefs(CONDITIONAL.test(content[source]) ? applyConditionals(content[source], folders, answers) : content[source], answers),
  }));
}

export async function buildZip(answers: KitAnswers, content: Record<string, string>): Promise<Blob> {
  const { default: JSZip } = await import("jszip");
  const zip = new JSZip();
  const root = zip.folder(zipBaseName(answers))!;
  // Fixed timestamp keeps the archive byte-identical for identical answers.
  const date = new Date("2026-01-01T00:00:00Z");
  for (const f of assembleKit(answers, content)) root.file(f.path, f.text, { date });
  return zip.generateAsync({ type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } });
}
