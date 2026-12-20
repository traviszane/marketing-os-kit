import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { COMBINATIONS, QUESTIONS, type KitAnswers } from "../src/lib/config";
import { loadContent } from "../src/lib/content-index";
import { buildManifest, comparePaths, FILE_RULES, zipFileName } from "../src/lib/manifest";
import { applyConditionals, renderStartHere } from "../src/lib/start-here";
import { toTreeLines } from "../src/lib/tree";
import { assembleKit } from "../src/lib/zip";

const content = loadContent();
const paths = Object.keys(content);

// ---- Expected file groups, written out by hand (independent of the rules in manifest.ts) ----
const BRAND = [
  "01-brand-foundation/positioning-worksheet.md",
  "01-brand-foundation/voice-guide.md",
  "01-brand-foundation/voice-skill.md",
];
const GET_FOUND_CORE = [
  "02-get-found/README.md",
  "02-get-found/aeo-answer-skill.md",
  "02-get-found/aeo-article-faq-template.md",
  "02-get-found/ai-visibility-tracker.csv",
  "02-get-found/ax-readiness-checklist.md",
  "02-get-found/llms.txt.example",
];
const GET_FOUND_LOCAL = [
  "02-get-found/gbp-ai-search-checklist.md",
  "02-get-found/review-request-scripts.md",
  "02-get-found/schema-local-business.json",
];
const GET_FOUND_STARTUP = [
  "02-get-found/comparison-page-template.md",
  "02-get-found/schema-software-application.json",
  "02-get-found/startup-aeo-ax-playbook.md",
];
const GET_FOUND_CREATOR = [
  "02-get-found/creator-entity-checklist.md",
  "02-get-found/schema-person.json",
];
const GET_FOUND_LAB = [
  "02-get-found/lab-discoverability-checklist.md",
  "02-get-found/schema-research-article.json",
];
const GET_FOUND_BUILDER = ["02-get-found/ax-site-audit.py"];
const CONTENT_ENGINE = [
  "03-content-engine/content-calendar.csv",
  "03-content-engine/idea-to-draft-skill.md",
  "03-content-engine/repurpose-skill.md",
];
const LAUNCH = [
  "04-launch-kit/announcement-rewrite-skill.md",
  "04-launch-kit/launch-narrative-worksheet.md",
];
const CUSTOMERS = [
  "05-customers/customer-proof-log.csv",
  "05-customers/newsletter-proof-template.md",
];
const TREND_RADAR = [
  "06-trend-radar/README.md",
  "06-trend-radar/classifier.py",
  "06-trend-radar/collector.py",
  "06-trend-radar/config.example.yaml",
  "06-trend-radar/requirements.txt",
];
const GUARDRAILS = ["07-guardrails/ai-use-policy.md", "07-guardrails/approval-checklist.md"];
const AI_INFRA = [
  "08-ai-infra/README.md",
  "08-ai-infra/benchmark-card-template.md",
  "08-ai-infra/benchmark-claim-skill.md",
  "08-ai-infra/example/1-raw-notes.md",
  "08-ai-infra/example/2-claims-check.md",
  "08-ai-infra/example/3-launch-post.md",
  "08-ai-infra/example/4-decisions.md",
  "08-ai-infra/example/README.md",
  "08-ai-infra/hugging-face-audit-skill.md",
  "08-ai-infra/hugging-face-playbook.md",
  "08-ai-infra/quickstart-review-skill.md",
  "08-ai-infra/technical-comparison-template.md",
  "08-ai-infra/technical-launch-skill.md",
];
const RESEARCH_LAB = [
  "08-research-lab/README.md",
  "08-research-lab/claims-ledger-skill.md",
  "08-research-lab/eval-reporting-template.md",
  "08-research-lab/example/1-source.md",
  "08-research-lab/example/2-claims-ledger.md",
  "08-research-lab/example/3-public-post.md",
  "08-research-lab/example/4-decisions.md",
  "08-research-lab/example/README.md",
  "08-research-lab/model-release-skill.md",
  "08-research-lab/paper-explainer-skill.md",
  "08-research-lab/release-readiness-checklist.md",
  "08-research-lab/research-agenda-template.md",
  "08-research-lab/research-scout-skill.md",
];
const AI_INFRA_BUILDER = ["08-ai-infra/hf-audit.py", "builder-kit/.github/workflows/weekly-hf-audit.yml"];
const RESEARCH_LAB_BUILDER = [
  "08-research-lab/research-scout/README.md",
  "08-research-lab/research-scout/scout.example.yaml",
  "08-research-lab/research-scout/scout.py",
  "builder-kit/.github/workflows/daily-research-scout.yml",
];
const BUILDER = [
  "builder-kit/.env.example",
  "builder-kit/.github/workflows/weekly-digest.yml",
  "builder-kit/README.md",
];

function expectedFor(a: KitAnswers): string[] {
  const files = [
    ...BRAND,
    ...GET_FOUND_CORE,
    ...(a.business === "local" ? GET_FOUND_LOCAL : []),
    ...(a.business === "startup" || a.business === "infra" ? [...GET_FOUND_STARTUP, ...LAUNCH] : []),
    ...(a.business === "creator" ? GET_FOUND_CREATOR : []),
    ...(a.business === "infra" ? AI_INFRA : []),
    ...(a.business === "lab" ? [...GET_FOUND_LAB, ...RESEARCH_LAB] : []),
    ...(a.setup === "builder" ? [...GET_FOUND_BUILDER, ...TREND_RADAR, ...BUILDER] : []),
    ...(a.setup === "builder" && a.business === "infra" ? AI_INFRA_BUILDER : []),
    ...(a.setup === "builder" && a.business === "lab" ? RESEARCH_LAB_BUILDER : []),
    ...CONTENT_ENGINE,
    ...CUSTOMERS,
    ...GUARDRAILS,
  ];
  // Claude kits ship each skill as an installable folder.
  const shipped = a.ai === "claude" ? files.map((f) => f.replace(/-skill\.md$/, "-skill/SKILL.md")) : files;
  return ["START_HERE.md", ...shipped.sort(comparePaths)];
}

// Every one of the 5 × 2 × 3 × 3 = 90 answer combinations.
const ALL: KitAnswers[] = [];
for (const business of QUESTIONS[0].options.map((o) => o.id))
  for (const setup of QUESTIONS[1].options.map((o) => o.id))
    for (const ai of QUESTIONS[2].options.map((o) => o.id))
      for (const bottleneck of QUESTIONS[3].options.map((o) => o.id)) ALL.push({ business, setup, ai, bottleneck });

const name = (a: KitAnswers) => `${a.business}/${a.setup}/${a.ai}/${a.bottleneck}`;
const combos = ALL.map((a) => ({ name: name(a), answers: a }));

describe("buildManifest", () => {
  it("covers all 90 combinations", () => {
    expect(ALL).toHaveLength(90);
    expect(COMBINATIONS).toBe(90);
  });

  it.each(combos)("$name → exact file list", ({ answers }) => {
    expect(buildManifest(answers, paths)).toEqual(expectedFor(answers));
  });

  // Two fully literal snapshots, so the expectedFor() helper itself is checked against plain data.
  it("literal: local / nocode", () => {
    expect(buildManifest({ business: "local", setup: "nocode", ai: "chatgpt", bottleneck: "getting-found" }, paths)).toEqual([
      "START_HERE.md",
      ...BRAND,
      "02-get-found/README.md",
      "02-get-found/aeo-answer-skill.md",
      "02-get-found/aeo-article-faq-template.md",
      "02-get-found/ai-visibility-tracker.csv",
      "02-get-found/ax-readiness-checklist.md",
      "02-get-found/gbp-ai-search-checklist.md",
      "02-get-found/llms.txt.example",
      "02-get-found/review-request-scripts.md",
      "02-get-found/schema-local-business.json",
      ...CONTENT_ENGINE,
      ...CUSTOMERS,
      ...GUARDRAILS,
    ]);
  });

  it("literal: startup / builder", () => {
    expect(buildManifest({ business: "startup", setup: "builder", ai: "chatgpt", bottleneck: "product-launches" }, paths)).toEqual([
      "START_HERE.md",
      ...BRAND,
      "02-get-found/README.md",
      "02-get-found/aeo-answer-skill.md",
      "02-get-found/aeo-article-faq-template.md",
      "02-get-found/ai-visibility-tracker.csv",
      "02-get-found/ax-readiness-checklist.md",
      "02-get-found/ax-site-audit.py",
      "02-get-found/comparison-page-template.md",
      "02-get-found/llms.txt.example",
      "02-get-found/schema-software-application.json",
      "02-get-found/startup-aeo-ax-playbook.md",
      ...CONTENT_ENGINE,
      ...LAUNCH,
      ...CUSTOMERS,
      ...TREND_RADAR,
      ...GUARDRAILS,
      ...BUILDER,
    ]);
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
      expect(m.filter((p) => /02-get-found\/schema-.*\.json$/.test(p)), name(a)).toHaveLength(1);
    }
  });

  it("every file rule points at a real content file", () => {
    for (const r of FILE_RULES) expect(paths, r.path).toContain(r.path);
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
    const configs = kit.filter((f) => f.path.startsWith("06-trend-radar/config"));
    expect(configs.map((f) => f.path)).toEqual(["06-trend-radar/config.example.yaml"]);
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
    expect(md).not.toMatch(/[^\n]\n(\*\*Day|\*\*Every|\*\*Builder|## )/);
  });

  it("Getting Found plan is specific to each business type", () => {
    const md = (business: KitAnswers["business"]) =>
      renderStartHere({ business, setup: "nocode", ai: "claude", bottleneck: "getting-found" }, content);
    expect(md("local")).toContain("gbp-ai-search-checklist.md");
    expect(md("startup")).toContain("comparison-page-template.md");
    expect(md("creator")).toContain("creator-entity-checklist.md");
    expect(md("creator")).not.toContain("comparison-page-template.md");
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
  const EXTERNAL = new Set(["06-trend-radar/config.yaml", "config.yaml", "SKILL.md", "llms.txt", "llms-full.txt", "robots.txt", "sitemap.xml", "scout.yaml", "seen.json"]);
  const PATH_REF = /`(?:\.\.\/)?((?:0\d-[\w-]+|builder-kit)\/[\w./-]+\.\w+)`/g;
  const BARE_REF = /`([\w-][\w.-]*\.(?:md|csv|json|py|yaml|yml|txt|example))`/g;

  const SKILL_REF = /`(?:0\d-[\w-]+\/)?([\w-]+-skill\/SKILL\.md)`/g;

  it.each(combos)("$name", ({ answers }) => {
    const kit = assembleKit(answers, content);
    const shipped = new Set(kit.map((f) => f.path));
    const basenames = new Set(kit.map((f) => f.path.split("/").pop()!));
    const broken: string[] = [];
    for (const f of kit) {
      for (const [, ref] of f.text.matchAll(PATH_REF)) if (!shipped.has(ref) && !EXTERNAL.has(ref)) broken.push(`${f.path} → ${ref}`);
      for (const [, ref] of f.text.matchAll(BARE_REF)) if (!basenames.has(ref) && !EXTERNAL.has(ref)) broken.push(`${f.path} → ${ref}`);
    }
    for (const f of kit)
      for (const [, ref] of f.text.matchAll(SKILL_REF))
        if (![...shipped].some((p) => p.endsWith(`/${ref}`))) broken.push(`${f.path} → ${ref}`);
    expect(broken).toEqual([]);
  });
});

describe("kit file integrity", () => {
  it("resolves every manifest file to non-empty text", () => {
    for (const a of ALL) for (const f of assembleKit(a, content)) expect(f.text?.length, f.path).toBeGreaterThan(0);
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
sys.path.insert(0, "content/06-trend-radar")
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
s = load("content/08-research-lab/research-scout/scout.py")
cfg = {"lab": {"mentions": ["Example Lab"]}, "gap_phrases": ["remains unclear"], "topics": [{"name": "T", "phrases": ["claim verification"], "must_include": ["language model"]}]}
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
h = load("content/08-ai-infra/hf-audit.py")
good = "---\\nlicense: mit\\n---\\n" + "word " * 200 + "\\n\`\`\`bash\\nrun\\n\`\`\`\\nLimitations: none tested. https://acme.dev/docs"
print(json.dumps([
  h.card_gaps("models", {"cardData": {"license": "mit"}, "pipeline_tag": "x", "library_name": "y"}, good, "acme.dev"),
  h.card_gaps("datasets", {}, "", ""),
  [t["num"] for t in h.unanswered([{"num": 1, "status": "open", "numComments": 1}, {"num": 2, "status": "open", "numComments": 2}, {"num": 3, "status": "closed", "numComments": 1}])],
]))`));
    expect(out).toEqual([[], ["no card", "no license", "no code to copy", "no limitations"], [1]]);
  });
});

describe("toTreeLines", () => {
  it("renders directories before files with box-drawing prefixes", () => {
    const lines = toTreeLines(["START_HERE.md", "a/x.md", "a/b/y.md"]).map((l) => l.prefix + l.name);
    expect(lines).toEqual(["├── a/", "│   ├── b/", "│   │   └── y.md", "│   └── x.md", "└── START_HERE.md"]);
  });
});
