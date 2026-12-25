/**
 * Smoke test: builds the real zip for every audience, unzips it, and uses it the way a customer would.
 *
 *   bun run smoke            offline: setup, doctor, claims check, plan check
 *   bun run smoke --online   also runs every GitHub workflow's own steps against the live sources,
 *                            with a stand-in for `gh` so no issue is ever opened
 *
 * Needs python3 and unzip. Works in a temporary folder and deletes it. `--keep` leaves it in place.
 */
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { QUESTIONS, type KitAnswers } from "../src/lib/config";
import { zipBaseName } from "../src/lib/manifest";
import { buildZip } from "../src/lib/zip";

const online = process.argv.includes("--online");
const CONTENT = join(import.meta.dir, "../content");
const content: Record<string, string> = Object.fromEntries(
  (readdirSync(CONTENT, { recursive: true, withFileTypes: true }) as import("node:fs").Dirent[])
    .filter((f) => f.isFile() && f.name !== ".DS_Store" && !f.name.endsWith(".pyc"))
    .map((f) => join(f.parentPath, f.name))
    .map((f) => [f.slice(CONTENT.length + 1), readFileSync(f, "utf8")]),
);

const tmp = mkdtempSync(join(tmpdir(), "kit-smoke-"));
let failures = 0;
const check = (ok: boolean, what: string, detail = "") => {
  console.log(`${ok ? "ok  " : "FAIL"} ${what}`);
  if (!ok) { failures++; console.log(detail.split("\n").slice(-25).map((l) => `       ${l}`).join("\n")); }
};

// A private Python environment, plus a `gh` that records what it was asked to do.
const bin = join(tmp, "venv/bin");
let r = spawnSync("python3", ["-m", "venv", join(tmp, "venv")], { encoding: "utf8" });
if (r.status === 0) r = spawnSync(join(bin, "pip"), ["install", "-q", "-r", join(CONTENT, "automation/requirements.txt")], { encoding: "utf8" });
if (r.status !== 0) throw new Error(`could not prepare Python: ${r.stderr}`);
const ghLog = join(tmp, "gh.log");
writeFileSync(join(bin, "gh"), `#!/usr/bin/env python3
import os, sys
a = sys.argv[1:]
if "--body-file" in a and not os.path.getsize(a[a.index("--body-file") + 1]): sys.exit("empty issue body")
open(${JSON.stringify(ghLog)}, "a").write(" ".join(a) + "\\n")
`);
chmodSync(join(bin, "gh"), 0o755);

const env = { PATH: `${bin}:${process.env.PATH}`, HOME: tmp, LANG: "C.UTF-8", PYTHONDONTWRITEBYTECODE: "1" };
const sh = (cwd: string, script: string, extra: Record<string, string> = {}) => {
  const p = spawnSync("bash", ["-e", "-o", "pipefail", "-c", script], { cwd, env: { ...env, ...extra }, encoding: "utf8", timeout: 900_000 });
  return { code: p.status, out: `${p.stdout}${p.stderr}` };
};
const expect = (cwd: string, name: string, script: string, code: number, text?: string) => {
  const p = sh(cwd, script);
  check(p.code === code && (!text || p.out.includes(text)), `${name}: ${script}`, `exit ${p.code}, expected ${code}${text ? ` and "${text}"` : ""}\n${p.out}`);
  return p.out;
};

try {
  for (const { id: business } of QUESTIONS[0].options) {
    for (const setup of ["nocode", "builder"] as const) {
      const answers: KitAnswers = { business, setup, ai: "claude", bottleneck: "getting-found" };
      const zip = join(tmp, `${business}-${setup}.zip`);
      writeFileSync(zip, Buffer.from(await (await buildZip(answers, content)).arrayBuffer()));
      const out = join(tmp, `${business}-${setup}`);
      mkdirSync(out);
      const p = spawnSync("unzip", ["-q", zip, "-d", out], { encoding: "utf8" });
      const kit = join(out, zipBaseName(answers));
      check(p.status === 0 && existsSync(join(kit, "START_HERE.md")), `${business}/${setup}: zip opens`, p.stderr);
      if (setup === "nocode") {
        check(!readdirSync(kit).some((f) => f.startsWith(".") || f === "automation"), `${business}/nocode: no code or hidden files`);
        continue;
      }

      const has = (f: string) => existsSync(join(kit, f));
      expect(kit, business, "python automation/kit.py doctor", 0, "READY");
      expect(kit, business, "python automation/kit.py setup", 0, "created");
      expect(kit, business, "python automation/kit.py setup", 0, "already there");
      const report = expect(kit, business, "python automation/kit.py doctor", 0, "skills installed");
      check(!report.includes("not installed"), `${business}: doctor sees the installed skills`, report);
      if (has("automation/claims-check.py")) expect(kit, business, "python automation/claims-check.py", 0);
      if (has("05-launch/example/rejected-draft.md")) expect(kit, business, "python automation/claims-check.py --register 05-launch/example/claims-register.csv 05-launch/example/rejected-draft.md", 1, "problem");
      if (has("automation/plan-check.py")) {
        expect(kit, business, "python automation/plan-check.py 07-growth/example/growth-plan.csv", 1, "DOESN'T ADD UP");
        expect(kit, business, "python automation/plan-check.py 07-growth/example/revised-plan.csv", 0, "ADDS UP");
      }
      if (!online) continue;

      // Run each workflow the way GitHub would: same steps, same order, same env, only `gh` is a stand-in.
      for (const file of readdirSync(join(kit, ".github/workflows")).sort()) {
        const wf = Bun.YAML.parse(readFileSync(join(kit, ".github/workflows", file), "utf8")) as any;
        const job = Object.values(wf.jobs)[0] as any;
        const outputs: Record<string, string> = {};
        const outFile = join(tmp, "outputs");
        const values: Record<string, string> = {
          "vars.HF_ORG": "huggingface", "vars.HF_DOMAIN": "huggingface.co", "vars.HF_LIBRARY": "transformers",
          "vars.AX_AUDIT_URL": "https://kit.traviszane.com", "vars.AX_AUDIT_PATHS": "",
          "github.token": "", "github.repository": "example/kit", "secrets.OPENALEX_API_KEY": "",
        };
        const fill = (o: Record<string, unknown> = {}) => Object.fromEntries(Object.entries(o).map(([k, v]) =>
          [k, String(v).replace(/\$\{\{\s*([^}]+?)\s*\}\}/g, (_, e: string) => {
            const value = e.startsWith("steps.") ? outputs[e.split(".").at(-1)!] : values[e];
            if (value === undefined) throw new Error(`${file}: unknown expression ${e}`);
            return value;
          })]));
        writeFileSync(ghLog, "");
        for (const step of job.steps.filter((s: any) => s.run && !s.run.startsWith("pip ") && !s.if?.includes("failure()"))) {
          writeFileSync(outFile, "");
          const p = sh(kit, step.run, { ...fill(job.env), ...fill(step.env), GITHUB_OUTPUT: outFile });
          for (const l of readFileSync(outFile, "utf8").split("\n")) if (l.includes("=")) outputs[l.slice(0, l.indexOf("="))] = l.slice(l.indexOf("=") + 1);
          check(p.code === 0, `${business}: ${file} → ${step.name}`, p.out);
          for (const l of p.out.split("\n").filter((l) => /^(warn|error)/.test(l))) console.log(`     ${l}`);
          if (p.code !== 0) break;
        }
      }
    }
  }
} finally {
  if (process.argv.includes("--keep")) console.log(`kept ${tmp}`);
  else rmSync(tmp, { recursive: true, force: true });
}
console.log(failures ? `\n${failures} check(s) failed` : "\nAll kits work.");
process.exit(failures ? 1 : 0);
