import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { QUESTIONS, type KitAnswers } from "../src/lib/config";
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
    ...(a.business === "startup" ? [...GET_FOUND_STARTUP, ...LAUNCH] : []),
    ...(a.business === "creator" ? GET_FOUND_CREATOR : []),
    ...(a.setup === "builder" ? [...GET_FOUND_BUILDER, ...TREND_RADAR, ...BUILDER] : []),
    ...CONTENT_ENGINE,
    ...CUSTOMERS,
    ...GUARDRAILS,
  ];
  return ["START_HERE.md", ...files.sort(comparePaths)];
}

// Every one of the 3 × 2 × 3 × 3 = 54 answer combinations.
const ALL: KitAnswers[] = [];
for (const business of QUESTIONS[0].options.map((o) => o.id))
  for (const setup of QUESTIONS[1].options.map((o) => o.id))
    for (const ai of QUESTIONS[2].options.map((o) => o.id))
      for (const bottleneck of QUESTIONS[3].options.map((o) => o.id)) ALL.push({ business, setup, ai, bottleneck });

const name = (a: KitAnswers) => `${a.business}/${a.setup}/${a.ai}/${a.bottleneck}`;
const combos = ALL.map((a) => ({ name: name(a), answers: a }));

describe("buildManifest", () => {
  it("covers all 54 combinations", () => expect(ALL).toHaveLength(54));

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
    expect(buildManifest({ business: "startup", setup: "builder", ai: "claude", bottleneck: "product-launches" }, paths)).toEqual([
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
      for (const f of GET_FOUND_CORE) expect(m, name(a)).toContain(f);
      expect(m.filter((p) => /02-get-found\/schema-.*\.json$/.test(p)), name(a)).toHaveLength(1);
    }
  });

  it("every file rule points at a real content file", () => {
    for (const r of FILE_RULES) expect(paths, r.path).toContain(r.path);
  });

  it("never ships build-time partials", () => {
    for (const a of ALL) expect(buildManifest(a, paths).some((p) => p.includes("_start-here"))).toBe(false);
  });

  it("does not depend on AI tool or bottleneck", () => {
    const base = { business: "local", setup: "builder" } as const;
    const a = buildManifest({ ...base, ai: "claude", bottleneck: "getting-found" }, paths);
    const b = buildManifest({ ...base, ai: "gemini", bottleneck: "product-launches" }, paths);
    expect(a).toEqual(b);
  });

  it("is order-independent with respect to input paths", () => {
    const a = ALL[20];
    expect(buildManifest(a, [...paths].reverse())).toEqual(buildManifest(a, paths));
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
  });

  it("applyConditionals honors folder, negated, and answer blocks", () => {
    const tpl = "a\n{{#if x}}\nyes\n{{/if}}\n{{#if !x}}\nno\n{{/if}}\n{{#if business:local}}\nlocal\n{{/if}}\nz";
    expect(applyConditionals(tpl, new Set(["x"]), { business: "local" })).toBe("a\nyes\nlocal\nz");
    expect(applyConditionals(tpl, new Set(), { business: "startup" })).toBe("a\nno\nz");
  });
});

describe("every shipped file only points to files that ship", () => {
  // Files people create themselves, or that live on their website rather than in the kit.
  const EXTERNAL = new Set(["06-trend-radar/config.yaml", "config.yaml", "SKILL.md", "llms.txt", "llms-full.txt", "robots.txt", "sitemap.xml"]);
  const PATH_REF = /`(?:\.\.\/)?((?:0\d-[\w-]+|builder-kit)\/[\w./-]+\.\w+)`/g;
  const BARE_REF = /`([\w-][\w.-]*\.(?:md|csv|json|py|yaml|yml|txt|example))`/g;

  it.each(combos)("$name", ({ answers }) => {
    const kit = assembleKit(answers, content);
    const shipped = new Set(kit.map((f) => f.path));
    const basenames = new Set(kit.map((f) => f.path.split("/").pop()!));
    const broken: string[] = [];
    for (const f of kit) {
      for (const [, ref] of f.text.matchAll(PATH_REF)) if (!shipped.has(ref) && !EXTERNAL.has(ref)) broken.push(`${f.path} → ${ref}`);
      for (const [, ref] of f.text.matchAll(BARE_REF)) if (!basenames.has(ref) && !EXTERNAL.has(ref)) broken.push(`${f.path} → ${ref}`);
    }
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

describe("toTreeLines", () => {
  it("renders directories before files with box-drawing prefixes", () => {
    const lines = toTreeLines(["START_HERE.md", "a/x.md", "a/b/y.md"]).map((l) => l.prefix + l.name);
    expect(lines).toEqual(["├── a/", "│   ├── b/", "│   │   └── y.md", "│   └── x.md", "└── START_HERE.md"]);
  });
});
