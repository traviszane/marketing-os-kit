import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COMBINATIONS, QUESTIONS, type KitAnswers } from "../src/lib/config";
import { loadContent } from "../src/lib/content-index";
import { buildEntries, buildManifest, comparePaths, FILE_RULES, zipFileName } from "../src/lib/manifest";
import { applyConditionals, renderStartHere } from "../src/lib/start-here";
import { fromQuery, toQuery } from "../src/lib/share";
import { toTreeLines } from "../src/lib/tree";
import { assembleKit } from "../src/lib/zip";

const content = loadContent();
const paths = Object.keys(content);

// ---- Expected file groups, written out by hand (independent of the rules in manifest.ts) ----
const under = (dir: string, ...names: string[]) => names.map((n) => `${dir}/${n}`);
const FOUNDATION = under("01-foundation", "ai-use-policy.md", "approval-checklist.md", "positioning-worksheet.md", "voice-guide.md", "voice-skill.md");
const PROOF_ALL = ["02-proof/customer-proof-log.csv"];
const CLAIMS = ["02-proof/claims-register.csv"];
const GET_FOUND_CORE = under("03-get-found", "README.md", "aeo-answer-skill.md", "aeo-article-faq-template.md",
  "ai-visibility-tracker.csv", "ax-readiness-checklist.md", "llms.txt.example");
const GET_FOUND_LOCAL = under("03-get-found", "gbp-ai-search-checklist.md", "review-request-scripts.md", "schema-local-business.json");
const GET_FOUND_SOFTWARE = under("03-get-found", "comparison-page-template.md", "schema-software-application.json", "startup-aeo-ax-playbook.md");
const GET_FOUND_CREATOR = under("03-get-found", "creator-entity-checklist.md", "schema-person.json");
const CONTENT = under("04-content", "content-calendar.csv", "idea-to-draft-skill.md", "newsletter-proof-template.md", "repurpose-skill.md");
const LAUNCH = under("05-launch", "announcement-rewrite-skill.md", "funding-announcement-skill.md", "launch-narrative-worksheet.md");
const GROWTH = under("07-growth", "README.md", "board-update-skill.md", "experiment-brief-template.md", "growth-plan.csv", "icp-evidence-skill.md",
  "message-map-template.md", "stage-guide.md", "team-operating-system.md", "win-loss-skill.md",
  "example/README.md", "example/decisions.md", "example/growth-plan.csv", "example/plan-check-result.md", "example/revised-plan.csv");
const DEMAND = ["06-signals/demand-scout-skill.md"];
const INFRA = [
  ...under("02-proof", "benchmark-card-template.md", "benchmark-claim-skill.md"),
  ...under("03-get-found", "hugging-face-audit-skill.md", "hugging-face-playbook.md", "technical-comparison-template.md"),
  ...under("05-launch", "README.md", "quickstart-review-skill.md", "technical-launch-skill.md"),
  ...under("05-launch/example", "1-raw-notes.md", "2-claims-check.md", "3-launch-post.md", "4-decisions.md", "README.md", "claims-register.csv", "rejected-draft.md"),
];
const LAB = [
  ...under("02-proof", "claims-ledger-skill.md", "eval-reporting-template.md"),
  ...under("03-get-found", "lab-discoverability-checklist.md", "schema-research-article.json"),
  "04-content/paper-explainer-skill.md",
  ...under("05-launch", "README.md", "model-release-skill.md", "release-readiness-checklist.md"),
  ...under("05-launch/example", "1-source.md", "2-claims-ledger.md", "3-public-post.md", "4-decisions.md", "README.md", "claims-register.csv", "rejected-draft.md"),
  ...under("06-signals", "research-agenda-template.md", "research-scout-skill.md"),
];
const BUILDER_ALL = [
  ".env.example", ".github/workflows/weekly-digest.yml", ".gitignore", "AGENTS.md", "CLAUDE.md", "README.md",
  ...under("automation", "kit.py", "requirements.txt", "site-audit.py"),
  ...under("automation/trend-radar", "README.md", "classifier.py", "collector.py", "config.example.yaml"),
];
const BUILDER_CLAIMS = [".github/workflows/claims-check.yml", "automation/claims-check.py", "drafts/README.md"];
const BUILDER_SCOUT = [".github/workflows/daily-scout.yml", ...under("automation/scout", "README.md", "scout.example.yaml", "scout.py")];
const BUILDER_HF = [".github/workflows/weekly-hf-audit.yml", "automation/hf-audit.py"];

const PER_AUDIENCE: Record<KitAnswers["business"], { always: string[]; builder: string[] }> = {
  startup: { always: [...CLAIMS, ...GET_FOUND_SOFTWARE, ...LAUNCH], builder: BUILDER_CLAIMS },
  scaleup: { always: [...CLAIMS, ...GET_FOUND_SOFTWARE, ...LAUNCH, ...GROWTH, ...DEMAND], builder: [...BUILDER_CLAIMS, ...BUILDER_SCOUT, "automation/plan-check.py"] },
  infra: { always: [...CLAIMS, ...GET_FOUND_SOFTWARE, ...LAUNCH, ...GROWTH, ...DEMAND, ...INFRA],
    builder: [...BUILDER_CLAIMS, ...BUILDER_SCOUT, ...BUILDER_HF, "automation/plan-check.py"] },
  lab: { always: [...CLAIMS, ...LAB], builder: [...BUILDER_CLAIMS, ...BUILDER_SCOUT] },
  creator: { always: GET_FOUND_CREATOR, builder: [] },
  local: { always: GET_FOUND_LOCAL, builder: [] },
};

function expectedFor(a: KitAnswers): string[] {
  const { always, builder } = PER_AUDIENCE[a.business];
  const files = [...FOUNDATION, ...PROOF_ALL, ...GET_FOUND_CORE, ...CONTENT, ...always, ...(a.setup === "builder" ? [...BUILDER_ALL, ...builder] : [])];
  // Claude kits ship each skill as an installable folder.
  const shipped = a.ai === "claude" ? files.map((f) => f.replace(/-skill\.md$/, "-skill/SKILL.md")) : files;
  return ["START_HERE.md", ...shipped.sort(comparePaths)];
}

// Every one of the 6 × 2 × 3 × 3 = 108 answer combinations.
const ALL: KitAnswers[] = [];
for (const business of QUESTIONS[0].options.map((o) => o.id))
  for (const setup of QUESTIONS[1].options.map((o) => o.id))
    for (const ai of QUESTIONS[2].options.map((o) => o.id))
      for (const bottleneck of QUESTIONS[3].options.map((o) => o.id)) ALL.push({ business, setup, ai, bottleneck });

const name = (a: KitAnswers) => `${a.business}/${a.setup}/${a.ai}/${a.bottleneck}`;
const combos = ALL.map((a) => ({ name: name(a), answers: a }));

describe("buildManifest", () => {
  it("covers all 108 combinations", () => {
    expect(ALL).toHaveLength(108);
    expect(COMBINATIONS).toBe(108);
  });

  it.each(combos)("$name → exact file list", ({ answers }) => {
    expect(buildManifest(answers, paths)).toEqual(expectedFor(answers));
  });

  // A fully literal snapshot, so the expectedFor() helper itself is checked against plain data.
  it("literal: local / nocode", () => {
    expect(buildManifest({ business: "local", setup: "nocode", ai: "chatgpt", bottleneck: "getting-found" }, paths)).toEqual([
      "START_HERE.md",
      "01-foundation/ai-use-policy.md",
      "01-foundation/approval-checklist.md",
      "01-foundation/positioning-worksheet.md",
      "01-foundation/voice-guide.md",
      "01-foundation/voice-skill.md",
      "02-proof/customer-proof-log.csv",
      "03-get-found/README.md",
      "03-get-found/aeo-answer-skill.md",
      "03-get-found/aeo-article-faq-template.md",
      "03-get-found/ai-visibility-tracker.csv",
      "03-get-found/ax-readiness-checklist.md",
      "03-get-found/gbp-ai-search-checklist.md",
      "03-get-found/llms.txt.example",
      "03-get-found/review-request-scripts.md",
      "03-get-found/schema-local-business.json",
      "04-content/content-calendar.csv",
      "04-content/idea-to-draft-skill.md",
      "04-content/newsletter-proof-template.md",
      "04-content/repurpose-skill.md",
    ]);
  });

  it("every content file ships to someone", () => {
    const shipped = new Set(ALL.flatMap((a) => buildEntries(a, paths).map((e) => e.source)));
    expect(paths.filter((p) => !p.startsWith("_") && !shipped.has(p))).toEqual([]);
  });

  it.each([
    ["local", "nocode", "marketing-os-kit-local-nocode.zip"],
    ["startup", "builder", "marketing-os-kit-startup-builder.zip"],
    ["creator", "nocode", "marketing-os-kit-creator-nocode.zip"],
  ] as const)("zip name for %s/%s", (business, setup, zip) => {
    expect(zipFileName({ business, setup })).toBe(zip);
  });

  it("every business type gets the AEO + AX core and exactly one schema template", () => {
    for (const a of ALL) {
      const m = buildManifest(a, paths);
      for (const f of GET_FOUND_CORE) expect(m, name(a)).toContain(a.ai === "claude" ? f.replace(/-skill\.md$/, "-skill/SKILL.md") : f);
      expect(m.filter((p) => /03-get-found\/schema-.*\.json$/.test(p)), name(a)).toHaveLength(1);
    }
  });

  it("every file rule points at a real content file", () => {
    for (const r of FILE_RULES) expect(paths.some((p) => (r.path.endsWith("/") ? p.startsWith(r.path) : p === r.path)), r.path).toBe(true);
  });

  it("never ships build-time partials", () => {
    for (const a of ALL) expect(buildManifest(a, paths).some((p) => p.includes("_start-here"))).toBe(false);
  });

  it("does not depend on the bottleneck, or on ChatGPT vs Gemini", () => {
    const base = { business: "local", setup: "builder" } as const;
    const a = buildManifest({ ...base, ai: "chatgpt", bottleneck: "getting-found" }, paths);
    const b = buildManifest({ ...base, ai: "gemini", bottleneck: "product-launches" }, paths);
    expect(a).toEqual(b);
  });

  it("is order-independent with respect to input paths", () => {
    const a = ALL[20];
    expect(buildManifest(a, [...paths].reverse())).toEqual(buildManifest(a, paths));
  });
});

describe("radar presets", () => {
  it.each([
    ["local", "HubSpot"],
    ["infra", "vLLM"],
    ["lab", "arXiv"],
  ] as const)("%s kits get one config.example.yaml with the right feeds", (business, marker) => {
    const kit = assembleKit({ business, setup: "builder", ai: "gemini", bottleneck: "getting-found" }, content);
    const configs = kit.filter((f) => f.path.startsWith("automation/trend-radar/config"));
    expect(configs.map((f) => f.path)).toEqual(["automation/trend-radar/config.example.yaml"]);
    expect(configs[0].text).toContain(marker);
    expect(configs[0].text).not.toContain("example.com");
  });
});

describe("skills", () => {
  const skills = paths.filter((p) => p.endsWith("-skill.md"));

  it.each(skills)("%s has valid frontmatter, an example path and the review line", (p) => {
    const text = content[p];
    const fm = text.match(/^---\nname: (.+)\ndescription: (.+)\n---\n/);
    expect(fm, "frontmatter").not.toBeNull();
    expect(fm![1]).toBe(p.split("/").pop()!.replace(/\.md$/, ""));
    expect(fm![1]).toMatch(/^[a-z0-9-]{1,64}$/);
    expect(fm![2].length).toBeLessThanOrEqual(1024);
    expect(fm![2], "a colon-space would break the YAML").not.toContain(": ");
    expect(text).toContain("## Output");
    // The site says every skill ends this way.
    expect(text).toContain("End with: `Draft ready for review—not published.`");
  });

  it.each(combos)("$name → Claude gets SKILL.md folders, others get named files", ({ answers }) => {
    const kit = assembleKit(answers, content);
    const all = kit.map((f) => f.path).join("\n");
    if (answers.ai === "claude") {
      expect(all).not.toMatch(/-skill\.md$/m);
      expect(all).toMatch(/voice-skill\/SKILL\.md$/m);
      for (const f of kit) expect(f.text, f.path).not.toMatch(/[\w-]+-skill\.md\b/);
    } else {
      expect(all).not.toContain("SKILL.md");
    }
    expect(new Set(kit.map((f) => f.path)).size).toBe(kit.length);
  });
});

describe("START_HERE.md", () => {
  const setupHeading: Record<KitAnswers["ai"], string> = {
    claude: "## Set up Claude",
    chatgpt: "## Set up ChatGPT",
    gemini: "## Set up Gemini",
  };

  it.each(combos)("$name → AI setup first, AEO + AX covered, no leftovers", ({ answers }) => {
    const md = renderStartHere(answers, content);
    const firstH2 = md.split("\n").find((l) => l.startsWith("## "));
    expect(firstH2?.startsWith(setupHeading[answers.ai])).toBe(true);
    expect(md).toMatch(/AEO/);
    expect(md).toMatch(/AX/);
    expect(md).not.toMatch(/\{\{|\}\}/);
    expect(md).not.toMatch(/\n{3,}/);
    // Every bold "Day" step and every heading starts its own paragraph (no glued Markdown).
    expect(md).not.toMatch(/[^\n]\n(\*\*Day|\*\*Every|\*\*Builder|\*\*This|\*\*From|\*\*Five|\*\*Weekly|## )/);
  });

  it("Getting Found plan is specific to each business type", () => {
    const md = (business: KitAnswers["business"]) =>
      renderStartHere({ business, setup: "nocode", ai: "claude", bottleneck: "getting-found" }, content);
    expect(md("local")).toContain("gbp-ai-search-checklist.md");
    expect(md("startup")).toContain("comparison-page-template.md");
    expect(md("creator")).toContain("creator-entity-checklist.md");
    expect(md("creator")).not.toContain("comparison-page-template.md");
    expect(md("scaleup")).toContain("stage-guide.md");
    expect(md("infra")).toContain("technical-comparison-template.md");
    expect(md("lab")).toContain("lab-discoverability-checklist.md");
  });

  it.each(combos)("$name → has a full five-day plan for exactly one audience", ({ answers }) => {
    const md = renderStartHere(answers, content);
    for (const day of ["**Day 1 ", "**Day 2 ", "**Day 3 ", "**Day 4 ", "**Day 5 "]) expect(md.split(day).length - 1, day).toBe(1);
  });

  it("applyConditionals can require two answers at once", () => {
    const tpl = "{{#if business:lab&setup:builder}}\nyes\n{{/if}}\n";
    expect(applyConditionals(tpl, new Set(), { business: "lab", setup: "builder" })).toBe("yes\n");
    expect(applyConditionals(tpl, new Set(), { business: "lab", setup: "nocode" })).toBe("");
    expect(applyConditionals(tpl, new Set(), { business: "infra", setup: "builder" })).toBe("");
  });

  it("applyConditionals accepts a list of answers", () => {
    const tpl = "{{#if business:startup|infra}}\nyes\n{{/if}}\n{{#if !business:startup|infra}}\nno\n{{/if}}\n";
    expect(applyConditionals(tpl, new Set(), { business: "infra" })).toBe("yes\n");
    expect(applyConditionals(tpl, new Set(), { business: "lab" })).toBe("no\n");
  });

  it("applyConditionals honors folder, negated, and answer blocks", () => {
    const tpl = "a\n{{#if x}}\nyes\n{{/if}}\n{{#if !x}}\nno\n{{/if}}\n{{#if business:local}}\nlocal\n{{/if}}\nz";
    expect(applyConditionals(tpl, new Set(["x"]), { business: "local" })).toBe("a\nyes\nlocal\nz");
    expect(applyConditionals(tpl, new Set(), { business: "startup" })).toBe("a\nno\nz");
  });
});

describe("every shipped file only points to files that ship", () => {
  // Files people create themselves, or that live on their website rather than in the kit.
  const EXTERNAL = new Set(["automation/trend-radar/config.yaml", "automation/scout/scout.yaml", "config.yaml", "SKILL.md", "llms.txt", "llms-full.txt",
    "robots.txt", "sitemap.xml", "scout.yaml", "digests/scout/seen.json"]);
  const PATH_REF = /(?<![\w/.-])((?:0\d-[\w-]+|automation|drafts|\.github)\/[\w./-]+\.\w+)/g;
  const FOLDER_REF = /`((?:0\d-[\w-]+|automation|drafts)\/(?:[\w-]+\/)*)`/g;
  const BARE_REF = /`([\w-][\w.-]*\.(?:md|csv|json|py|yaml|yml|txt|example))`/g;

  const SKILL_REF = /`(?:0\d-[\w-]+\/)?([\w-]+-skill\/SKILL\.md)`/g;

  it.each(combos)("$name", ({ answers }) => {
    const kit = assembleKit(answers, content);
    const shipped = new Set(kit.map((f) => f.path));
    const basenames = new Set(kit.map((f) => f.path.split("/").pop()!));
    const broken: string[] = [];
    for (const f of kit) {
      for (const [, ref] of f.text.matchAll(PATH_REF)) if (!(f.path === "automation/kit.py" && ref.includes("claims-register")) && !shipped.has(ref) && !EXTERNAL.has(ref)) broken.push(`${f.path} → ${ref}`);
      for (const [, ref] of f.text.matchAll(FOLDER_REF)) if (![...shipped].some((p) => p.startsWith(ref))) broken.push(`${f.path} → ${ref}`);
      for (const [, ref] of f.text.matchAll(BARE_REF)) if (!basenames.has(ref) && !EXTERNAL.has(ref)) broken.push(`${f.path} → ${ref}`);
    }
    for (const f of kit)
      for (const [, ref] of f.text.matchAll(SKILL_REF))
        if (![...shipped].some((p) => p.endsWith(`/${ref}`))) broken.push(`${f.path} → ${ref}`);
    expect(broken).toEqual([]);
  });
});

describe("kit file integrity", () => {
  it("resolves every manifest file to non-empty text with no template code left in it", () => {
    for (const a of ALL) for (const f of assembleKit(a, content)) {
      expect(f.text?.length, f.path).toBeGreaterThan(0);
      expect(f.text, f.path).not.toMatch(/\{\{#if|\{\{\/if/);
    }
  });

  it("ships clean UTF-8 text (no binary clipboard dumps)", () => {
    for (const p of paths) expect(content[p].startsWith("bplist"), p).toBe(false);
  });

  it("schema templates are valid JSON-LD skeletons", () => {
    for (const p of paths.filter((p) => p.endsWith(".json"))) {
      const json = JSON.parse(content[p]);
      expect(json["@context"], p).toBe("https://schema.org");
      expect(typeof json["@type"], p).toBe("string");
    }
  });

  let hasPython = false;
  try {
    execFileSync("python3", ["--version"]);
    hasPython = true;
  } catch {}

  it.skipIf(!hasPython)("Python scripts compile", () => {
    for (const p of paths.filter((p) => p.endsWith(".py"))) {
      execFileSync("python3", ["-c", "import ast,sys; ast.parse(sys.stdin.read())"], { input: content[p] });
    }
  });
});

describe("trend radar scoring", () => {
  // Runs the real classifier. Its third-party imports are stubbed, because scoring doesn't use them.
  const score = (title: string, keyword: string): number => {
    const code = `
import sys, types, json
yaml = types.ModuleType("yaml"); sys.modules["yaml"] = yaml
d = types.ModuleType("defusedxml"); e = types.ModuleType("defusedxml.ElementTree"); e.fromstring = None
sys.modules["defusedxml"] = d; sys.modules["defusedxml.ElementTree"] = e
sys.dont_write_bytecode = True
sys.path.insert(0, "content/automation/trend-radar")
from classifier import score_item
title, kw = json.loads(sys.stdin.read())
print(score_item({"title": title}, [{"name": "t", "weight": 1, "keywords": [kw]}])[0])`;
    return Number(execFileSync("python3", ["-c", code], { input: JSON.stringify([title, keyword]) }).toString());
  };
  it.each([
    ["Cloud storage prices drop", "rag", 0],
    ["Palaeontology news", "aeo", 0],
    ["RAG pipelines in production", "rag", 2],
    ["New agents for support", "agent", 2],
    ["Quantized models on laptops", "quantiz*", 2],
    ["Anything at all", "*", 0],
  ])("%s / %s → %i", (title, kw, want) => expect(score(title, kw)).toBe(want));
});

describe("AI kit scripts", () => {
  // Same stubs as above; none of these tests touch the network.
  const py = (body: string) => execFileSync("python3", ["-c", `
import sys, types, json, importlib.util
from datetime import datetime, timezone
y = types.ModuleType("yaml"); sys.modules["yaml"] = y
d = types.ModuleType("defusedxml"); e = types.ModuleType("defusedxml.ElementTree"); e.fromstring = None
sys.modules["defusedxml"] = d; sys.modules["defusedxml.ElementTree"] = e
sys.dont_write_bytecode = True
def load(path):
    spec = importlib.util.spec_from_file_location("m", path); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m
${body}`]).toString().trim();
  const SCOUT = `
s = load("content/automation/scout/scout.py")
cfg = {"you": {"mentions": ["Example Lab"]}, "gap_phrases": ["remains unclear"], "topics": [{"name": "T", "phrases": ["claim verification"], "must_include": ["language model"]}]}
now = datetime.now(timezone.utc)
def c(title, text, kind="paper"): return s.classify(s.item(kind, "arXiv", title, title, "https://x.org/1", text, now), cfg)
`;

  it("scout quotes the gap sentence, and needs both the phrase and its context", () => {
    const out = JSON.parse(py(`${SCOUT}
hit = c("Claim verification", "We use a language model. Why it works remains unclear. The end.")
print(json.dumps([hit["section"], hit["gap"], c("Claim verification in retail", "Consumer law."), c("Other", "a language model")]))`));
    expect(out).toEqual(["gap", "Why it works remains unclear.", null, null]);
  });

  it("scout puts mentions of the lab first, even off topic", () => {
    expect(py(`${SCOUT}\nprint(c("A thread", "Has anyone tried the Example Lab code?", "talk")["section"])`)).toBe("ours");
  });

  it("scout ignores to-do issues and issue template text, but keeps someone who is stuck", () => {
    const out = JSON.parse(py(`${SCOUT}
def gh(body): return s.classify(s.item("talk", "GitHub issue in a/b", body, "language model claim verification", "https://x.org/1", s.issue_text(body), now, needs_gap=True), cfg)
print(json.dumps([gh("Add it to the pipeline."), gh("## Checklist\\n- [x] I read what remains unclear\\n<!-- remains\\nunclear -->\\nAdd it."), gh("Add any other context, or what remains unclear, here."), gh("### Problem\\n**What remains unclear?**\\nWhy it stalls remains unclear.\\n## Notes")["gap"]]))`));
    expect(out).toEqual([null, null, null, "Why it stalls remains unclear."]);
  });

  it("reports never link straight to someone's GitHub issue, which would post a mention in their project", () => {
    const links = JSON.parse(py(`${SCOUT}
print(json.dumps([s.md_link(u) for u in ["https://github.com/a/b/issues/1", "https://www.github.com/a/b/pull/2#x", "https://github.com/a/b/releases/tag/v1", "https://e.co/github.com/a/b/issues/1"]]))`));
    expect(links).toEqual(["<https://redirect.github.com/a/b/issues/1>", "<https://redirect.github.com/a/b/pull/2#x>", "<https://github.com/a/b/releases/tag/v1>", "<https://e.co/github.com/a/b/issues/1>"]);
  });

  it("scout treats a paper's versions and mirrors as one item", () => {
    expect(py(`${SCOUT}\nprint(s.arxiv_key("https://arxiv.org/abs/2612.28946v2") == s.arxiv_key("2612.28946"))`)).toBe("True");
  });

  it("scout escapes hostile text and says which sources failed", () => {
    const md = py(`${SCOUT}
x = c("claim verification ![x](https://evil.example/p.gif) @someone", "language model"); x["url"] = "javascript:alert(1)"
print(s.render([x], ["openalex"], "Lab", "2026-01-01", 10))`);
    expect(md).not.toContain("![x](");
    expect(md).not.toContain("@someone");
    expect(md).not.toContain("javascript:");
    expect(md).toContain("**Not checked today:** openalex");
  });

  it("Hugging Face audit finds gaps, and counts a thread as answered once anyone replies", () => {
    const out = JSON.parse(py(`
h = load("content/automation/hf-audit.py")
good = "---\\nlicense: mit\\n---\\n" + "word " * 200 + "\\n\`\`\`bash\\nrun\\n\`\`\`\\nLimitations: none tested. https://acme.dev/docs"
print(json.dumps([
  h.card_gaps("models", {"cardData": {"license": "mit"}, "pipeline_tag": "x", "library_name": "y"}, good, "acme.dev"),
  h.card_gaps("datasets", {}, "", ""),
  [t["num"] for t in h.unanswered([{"num": 1, "status": "open", "numComments": 1}, {"num": 2, "status": "open", "numComments": 2}, {"num": 3, "status": "closed", "numComments": 1}])],
]))`));
    expect(out).toEqual([[], ["no card", "no license", "no code to copy", "no limitations"], [1]]);
  });
});

describe("claims-check.py", () => {
  const dir = mkdtempSync(join(tmpdir(), "claims-"));
  const HEAD = "id,status,claim,conditions,must_say,evidence,owner,checked_on,expires_on\n";
  const ROW = 'fast,approved,"Median latency fell from 400 ms to 100 ms, or 4x",8 GB card,Team plan,https://e.co,Ana,2026-01-01,2999-01-01\n';
  const run = (draft: string, rows = ROW, env: Record<string, string> = {}) => {
    writeFileSync(join(dir, "r.csv"), HEAD + rows);
    writeFileSync(join(dir, "d.md"), draft);
    const r = spawnSync("python3", ["content/automation/claims-check.py", join(dir, "d.md"), "--register", join(dir, "r.csv")],
      { encoding: "utf8", env: { ...process.env, GITHUB_ACTIONS: "", ...env } });
    return { ok: r.status === 0, out: r.stdout + r.stderr };
  };

  it.each([
    ["an approved claim with its condition", "On the Team plan, latency fell to 100 ms."],
    ["the same number written another way", "On the **Team plan** it is 4 times faster: 100 milliseconds."],
    ["a condition split across lines", "On the Team\nplan, 100ms."],
    ["numbers without a performance unit", "We shipped v2.4 on 4 March 2026 to 300 people. Step 3 is new."],
    ["code, links and front matter", "---\ntitle: 9x\n---\n`9x` [a](https://e.co/9x)\n\n```\n9x fastest\n```\n"],
    ["a waived line with a reason", "They claim 9x. <!-- claims-ok: quoting a competitor -->"],
  ])("passes %s", (_n, draft) => expect(run(draft)).toMatchObject({ ok: true }));

  it.each([
    ["an unknown number", "On the Team plan it's 9x faster.", "not in the claims register"],
    ["a missing condition", "Latency fell to 100 ms.", "without its condition(s): Team plan"],
    ["a condition that's only in a comment", "Latency fell to 100 ms. <!-- Team plan -->", "without its condition"],
    ["a different unit", "On the Team plan, 100 s.", "not in the claims register"],
    ["a superlative", "The fastest option.", '"fastest"'],
    ["money", "Saves $4 a month.", '"$4"'],
    ["an open question", "It works on [CONFIRM FACT].", "CONFIRM FACT"],
    ["a waiver with no reason", "It's 9x. <!-- claims-ok: -->", "needs a reason"],
    ["a number after an unclosed code block opens and closes", "```\ncode\n```\n9x", '"9x"'],
  ])("fails %s", (_n, draft, why) => {
    const r = run(draft);
    expect(r.ok).toBe(false);
    expect(r.out).toContain(why);
  });

  it("stops trusting a claim that has expired, was retired or was never approved", () => {
    const draft = "On the Team plan, 100 ms.";
    expect(run(draft, ROW.replace("2999", "2020")).out).toContain("has expired");
    expect(run(draft, ROW.replace("approved", "retired")).out).toContain("which is retired");
    expect(run(draft, ROW.replace("approved", "draft")).out).toContain("which is draft");
    expect(run(draft, ROW.replace("2999-01-01", "soon")).ok).toBe(false);
    expect(run(draft, ROW.replace("https://e.co", "")).out).toContain("evidence is empty");
  });

  it("the output shown on the page is the script's real output", () => {
    const r = spawnSync("python3", ["../../automation/claims-check.py", "--register", "claims-register.csv", "rejected-draft.md"],
      { cwd: "content/05-launch/example-infra", encoding: "utf8", env: { ...process.env, GITHUB_ACTIONS: "" } });
    expect(r.status).toBe(1);
    expect(readFileSync("src/data/claims-check-output.txt", "utf8")).toBe(r.stdout);
  });

  it("can't be used to inject GitHub workflow commands", () => {
    const r = run("::set-output name=x::y [CONFIRM FACT]\n%0A::error::9x", ROW, { GITHUB_ACTIONS: "true" });
    for (const line of r.out.split("\n").filter((l) => l.startsWith("::"))) expect(line).toMatch(/^::(error|warning|notice) file=/);
  });
});

describe("plan-check.py", () => {
  const dir = mkdtempSync(join(tmpdir(), "plan-"));
  const example = content["07-growth/example/growth-plan.csv"];
  const run = (csv: string) => {
    writeFileSync(join(dir, "p.csv"), csv);
    const r = spawnSync("python3", ["content/automation/plan-check.py", join(dir, "p.csv")], { encoding: "utf8" });
    return { code: r.status, out: r.stdout + r.stderr };
  };

  it("the saved example is the script's real output", () => {
    const strip = (t: string) => t.replace(/^#+ /gm, "").trim();
    expect(strip(content["07-growth/example/plan-check-result.md"])).toContain(strip(run(example).out));
    expect(run(example).code).toBe(1);
    expect(run(content["07-growth/example/revised-plan.csv"])).toMatchObject({ code: 0 });
  });

  it("does the arithmetic", () => {
    // 100 days, 50-day cycle: half of 400 leads count. 200 x 50% x 50% x 1,000 = 50,000, plus 100,000 x 50% open.
    const plan = { days_in_period: 100, new_arr_target: 100000, average_deal: 1000, win_rate: "50%", lead_to_opportunity: 0.5, sales_cycle_days: 50,
      open_pipeline: "100000", planned_leads: 400, ramped_reps: 10, deals_per_rep: 100, sales_marketing_cost: 50000, gross_margin: 1 };
    const csv = (p: object) => "input,plan,last_actual,what_it_means\n" + Object.entries(p).map(([k, v]) => `${k},${v},,`).join("\n") + "\n";
    const r = run(csv(plan));
    expect(r.out).toContain("closes about **100,000** of a **100,000** target (100%)");
    expect(r.out).toContain("Payback: 6 months");
    expect(run(csv({ ...plan, sales_cycle_days: 150 })).out).toContain("closes about **50,000**");
    expect(run(csv({ ...plan, win_rate: 25 })).out).toContain("write 25% as 0.25");
    expect(run(csv({ ...plan, average_deal: 0 })).out).toContain("more than zero");
    expect(run(csv({ ...plan, win_rate: "nan" })).code).toBe(1);
  });

  it("asks for the blanks in the starter file", () => expect(run(content["07-growth/growth-plan.csv"]).out).toContain("fill in the plan column"));
});

describe("toTreeLines", () => {
  it("renders directories before files with box-drawing prefixes", () => {
    const lines = toTreeLines(["START_HERE.md", "a/x.md", "a/b/y.md"]).map((l) => l.prefix + l.name);
    expect(lines).toEqual(["├── a/", "│   ├── b/", "│   │   └── y.md", "│   └── x.md", "└── START_HERE.md"]);
  });
});

describe("shareable links", () => {
  it("round-trips every answer and ignores anything unknown", () => {
    const answers: KitAnswers = { business: "infra", setup: "builder", ai: "claude", bottleneck: "getting-found" };
    expect(fromQuery(toQuery(answers))).toEqual(answers);
    expect(fromQuery("?for=lab")).toEqual({ business: "lab" });
    expect(fromQuery('?for="><script>&setup=__proto__&ai=&x=1')).toEqual({});
  });
});
