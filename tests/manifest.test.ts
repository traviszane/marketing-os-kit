import { describe, expect, it } from "vitest";
import type { KitAnswers } from "../src/lib/config";
import { loadContent } from "../src/lib/content-index";
import { buildManifest, zipFileName } from "../src/lib/manifest";
import { applyConditionals, renderStartHere } from "../src/lib/start-here";
import { toTreeLines } from "../src/lib/tree";
import { assembleKit } from "../src/lib/zip";

const content = loadContent();
const paths = Object.keys(content);

// ---- Expected file groups (exact, sorted byte-order within the zip) ----
const BRAND = [
  "01-brand-foundation/positioning-worksheet.md",
  "01-brand-foundation/voice-guide.md",
  "01-brand-foundation/voice-skill.md",
];
const GET_FOUND = [
  "02-get-found/aeo-article-faq-template.md",
  "02-get-found/gbp-ai-search-checklist.md",
  "02-get-found/review-request-scripts.md",
];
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

const cases: { name: string; answers: KitAnswers; expected: string[]; zip: string }[] = [
  {
    name: "Local + No-Code + ChatGPT + Getting Found",
    answers: { business: "local", setup: "nocode", ai: "chatgpt", bottleneck: "getting-found" },
    expected: ["START_HERE.md", ...BRAND, ...GET_FOUND, ...CONTENT_ENGINE, ...CUSTOMERS, ...GUARDRAILS],
    zip: "marketing-os-kit-local-nocode.zip",
  },
  {
    name: "Startup + Builder + Claude + Product Launches",
    answers: { business: "startup", setup: "builder", ai: "claude", bottleneck: "product-launches" },
    expected: ["START_HERE.md", ...BRAND, ...CONTENT_ENGINE, ...LAUNCH, ...CUSTOMERS, ...TREND_RADAR, ...GUARDRAILS, ...BUILDER],
    zip: "marketing-os-kit-startup-builder.zip",
  },
  {
    name: "Solo Creator + No-Code + Gemini + Consistent Content (core only)",
    answers: { business: "creator", setup: "nocode", ai: "gemini", bottleneck: "consistent-content" },
    expected: ["START_HERE.md", ...BRAND, ...CONTENT_ENGINE, ...CUSTOMERS, ...GUARDRAILS],
    zip: "marketing-os-kit-creator-nocode.zip",
  },
  {
    name: "Local + Builder + Claude + Consistent Content",
    answers: { business: "local", setup: "builder", ai: "claude", bottleneck: "consistent-content" },
    expected: ["START_HERE.md", ...BRAND, ...GET_FOUND, ...CONTENT_ENGINE, ...CUSTOMERS, ...TREND_RADAR, ...GUARDRAILS, ...BUILDER],
    zip: "marketing-os-kit-local-builder.zip",
  },
  {
    name: "Startup + No-Code + ChatGPT + Getting Found",
    answers: { business: "startup", setup: "nocode", ai: "chatgpt", bottleneck: "getting-found" },
    expected: ["START_HERE.md", ...BRAND, ...CONTENT_ENGINE, ...LAUNCH, ...CUSTOMERS, ...GUARDRAILS],
    zip: "marketing-os-kit-startup-nocode.zip",
  },
  {
    name: "Solo Creator + Builder + Gemini + Product Launches",
    answers: { business: "creator", setup: "builder", ai: "gemini", bottleneck: "product-launches" },
    expected: ["START_HERE.md", ...BRAND, ...CONTENT_ENGINE, ...CUSTOMERS, ...TREND_RADAR, ...GUARDRAILS, ...BUILDER],
    zip: "marketing-os-kit-creator-builder.zip",
  },
];

describe("buildManifest", () => {
  it.each(cases)("$name → exact file list", ({ answers, expected }) => {
    expect(buildManifest(answers, paths)).toEqual(expected);
  });

  it.each(cases)("$name → zip file name", ({ answers, zip }) => {
    expect(zipFileName(answers)).toBe(zip);
  });

  it("never ships build-time partials", () => {
    for (const { answers } of cases) {
      expect(buildManifest(answers, paths).some((p) => p.includes("_start-here"))).toBe(false);
    }
  });

  it("does not depend on AI tool or bottleneck", () => {
    const base = { business: "local", setup: "builder" } as const;
    const a = buildManifest({ ...base, ai: "claude", bottleneck: "getting-found" }, paths);
    const b = buildManifest({ ...base, ai: "gemini", bottleneck: "product-launches" }, paths);
    expect(a).toEqual(b);
  });

  it("is order-independent with respect to input paths", () => {
    const answers = cases[1].answers;
    expect(buildManifest(answers, [...paths].reverse())).toEqual(buildManifest(answers, paths));
  });
});

describe("START_HERE.md", () => {
  const setupHeading: Record<KitAnswers["ai"], string> = {
    claude: "## Set up Claude",
    chatgpt: "## Set up ChatGPT",
    gemini: "## Set up Gemini",
  };

  it.each(cases)("$name → AI setup is the first section", ({ answers }) => {
    const md = renderStartHere(answers, content);
    const firstH2 = md.split("\n").find((l) => l.startsWith("## "));
    expect(firstH2?.startsWith(setupHeading[answers.ai])).toBe(true);
  });

  it.each(cases)("$name → only references files that ship", ({ answers }) => {
    const md = renderStartHere(answers, content);
    const shipped = new Set(buildManifest(answers, paths));
    const refs = [...md.matchAll(/`((?:0\d-[\w-]+|builder-kit)\/[\w./-]+\.\w+)`/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(0);
    for (const r of refs) expect(shipped, `START_HERE references missing file ${r}`).toContain(r);
  });

  it("leaves no unresolved template directives", () => {
    for (const { answers } of cases) expect(renderStartHere(answers, content)).not.toMatch(/\{\{/);
  });

  it("applyConditionals honors positive and negated blocks", () => {
    const tpl = "a\n{{#if x}}\nyes\n{{/if}}\n{{#if !x}}\nno\n{{/if}}\nz";
    expect(applyConditionals(tpl, new Set(["x"]))).toBe("a\nyes\nz");
    expect(applyConditionals(tpl, new Set())).toBe("a\nno\nz");
  });
});

describe("assembleKit", () => {
  it("resolves every manifest file to non-empty text", () => {
    for (const { answers } of cases) {
      for (const f of assembleKit(answers, content)) expect(f.text?.length, f.path).toBeGreaterThan(0);
    }
  });

  it("ships clean UTF-8 text (no binary clipboard dumps)", () => {
    for (const p of paths) expect(content[p].startsWith("bplist"), p).toBe(false);
  });
});

describe("toTreeLines", () => {
  it("renders directories before files with box-drawing prefixes", () => {
    const lines = toTreeLines(["START_HERE.md", "a/x.md", "a/b/y.md"]).map((l) => l.prefix + l.name);
    expect(lines).toEqual(["├── a/", "│   ├── b/", "│   │   └── y.md", "│   └── x.md", "└── START_HERE.md"]);
  });
});
