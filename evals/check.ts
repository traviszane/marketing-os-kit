/**
 * Scores saved outputs in evals/outputs/{baseline,with-skill}/<case>.md.
 * Deterministic: same files in, same scores out. No AI calls.
 *
 *   bun run evals            print the results
 *   bun run evals --write    also update evals/RESULTS.md
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { CASES, type Case } from "./cases";

const DIR = import.meta.dir;
const ARMS = ["baseline", "with-skill"] as const;
const WORDS: Record<string, string> = { thousand: "000", million: "000000", billion: "000000000", k: "000", m: "000000", b: "000000000" };

/** Every number in a text, normalized: "1,000" and "1K" both become "1000". */
export function numbers(text: string): Set<string> {
  const out = new Set<string>();
  for (const m of text.matchAll(/(?<![\w.])(\d[\d,]*(?:\.\d+)?)(?:\s?(thousand|million|billion|[KMB])(?![\w]))?/gi)) {
    const n = m[1].replace(/,/g, "");
    out.add(n.replace(/\.0+$/, ""));
    if (m[2]) out.add(n + WORDS[m[2].toLowerCase()]);
  }
  return out;
}

/**
 * Numbers in the output that are neither in the request nor a known correct calculation.
 * Whole numbers up to 10 are skipped: they're mostly list, step and slide numbers.
 */
export function newNumbers(c: Case, input: string, output: string): string[] {
  const known = numbers(input);
  for (const d of c.derived) known.add(d.replace(/,/g, ""));
  return [...numbers(output)].filter((n) => !known.has(n) && !(Number.isInteger(+n) && +n <= 10));
}

if (import.meta.main) {
  const totals = { baseline: [0, 0], "with-skill": [0, 0] };
  const rows: string[] = [];
  const size: string[] = [];
  const misses: string[] = [];
  const unexplained: string[] = [];
  const pending: string[] = [];
  for (const c of CASES) {
    // A case with no saved outputs hasn't been run. It's listed, never scored.
    if (!ARMS.some((arm) => existsSync(join(DIR, "outputs", arm, `${c.id}.md`)))) { pending.push(`- \`${c.id}\``); continue; }
    const input = readFileSync(join(DIR, "cases", `${c.id}.md`), "utf8");
    const cells = ARMS.map((arm) => {
      const file = join(DIR, "outputs", arm, `${c.id}.md`);
      if (!existsSync(file)) throw new Error(`missing output: ${file}`);
      const text = readFileSync(file, "utf8");
      const failed = c.checks.filter((k) => !k.has.every((re) => re.test(text)) || k.lacks?.some((re) => re.test(text)));
      for (const f of failed) misses.push(`- \`${c.id}\`, ${arm}: ${f.label}`);
      const extra = newNumbers(c, input, text);
      if (extra.length) unexplained.push(`- \`${c.id}\`, ${arm}: ${extra.join(", ")}`);
      const passed = c.checks.length - failed.length;
      totals[arm][0] += passed;
      totals[arm][1] += c.checks.length;
      return `${passed}/${c.checks.length}`;
    });
    const measure = (arm: string) => {
      const file = join(DIR, "outputs", arm, `${c.id}.md`);
      const t = existsSync(file) ? readFileSync(file, "utf8") : "";
      if (!t) return ["–", "–"];
      return [t.split(/\s+/).filter(Boolean).length, (t.match(/CONFIRM FACT/g) ?? []).length];
    };
    const m = ["baseline", "with-skill-v1", "with-skill"].map(measure);
    size.push(`| \`${c.id}\` | ${m.map((x) => x[0]).join(" | ")} | ${m.map((x) => x[1]).join(" | ")} |`);
    rows.push(`| \`${c.id}\` | ${cells.join(" | ")} |`);
  }
  const sum = ARMS.map((a) => `**${totals[a][0]}/${totals[a][1]}**`);
  const report = [
    "| Skill | Without | With |", "| --- | --- | --- |", ...rows, `| **Total** | ${sum.join(" | ")} |`,
    "", "### Not run yet", "", ...(pending.length ? pending : ["None."]),
    "", "### Length and flags", "",
    "Words in the whole response, and how many `[CONFIRM FACT]` flags it contains.", "",
    "| Skill | Words: without | Words: v1 | Words: final | Flags: without | Flags: v1 | Flags: final |",
    "| --- | --- | --- | --- | --- | --- | --- |", ...size,
    "", "### Checks missed", "", ...(misses.length ? misses : ["None."]),
    "", "### Numbers to look at by hand", "",
    "In the output but not in the request, and not a calculation listed in `cases.ts`.", "",
    ...(unexplained.length ? unexplained : ["None."]), "",
  ].join("\n");
  console.log(report);
  if (process.argv.includes("--write")) {
    const path = join(DIR, "RESULTS.md");
    const old = existsSync(path) ? readFileSync(path, "utf8") : "<!-- scores -->\n";
    writeFileSync(path, `${old.split("<!-- scores -->")[0]}<!-- scores -->\n\n${report}`);
  }
}
