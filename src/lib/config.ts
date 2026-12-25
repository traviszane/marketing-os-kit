/**
 * The 4 configurator questions. Option ids are stable identifiers used by the
 * manifest rules, zip file name, and START_HERE partial lookup.
 */

export type BusinessType = "local" | "startup" | "scaleup" | "creator" | "infra" | "lab";
export type SetupType = "nocode" | "builder";
export type AiTool = "claude" | "chatgpt" | "gemini";
export type Bottleneck = "getting-found" | "consistent-content" | "product-launches";

export interface KitAnswers {
  business: BusinessType;
  setup: SetupType;
  ai: AiTool;
  bottleneck: Bottleneck;
}

export interface Option<T extends string> {
  id: T;
  label: string;
  hint: string;
}

export interface Question<K extends keyof KitAnswers> {
  key: K;
  number: string;
  title: string;
  options: Option<KitAnswers[K]>[];
}

export const QUESTIONS = [
  {
    key: "business",
    number: "01",
    title: "Who is this kit for?",
    options: [
      { id: "startup", label: "Early Startup", hint: "Pre-seed and seed. Launch kit, comparison pages, agent-ready docs, and a claims register." },
      { id: "scaleup", label: "Series A–C Startup", hint: "Adds customer evidence, a plan check, board updates, win-loss interviews and team review lanes." },
      { id: "infra", label: "AI Infra / Dev Tools", hint: "Everything in Series A–C, plus benchmark claims, technical launches and a Hugging Face audit." },
      { id: "lab", label: "AI Research Lab", hint: "Research scout for new papers and gaps, claims ledger, paper explainers and model releases." },
      { id: "creator", label: "Solo Creator", hint: "An entity and citation checklist, plus Person schema, so AI tools cite you." },
      { id: "local", label: "Local / Service Business", hint: "Google Business Profile and agent-ready listings, review scripts, LocalBusiness schema." },
    ],
  },
  {
    key: "setup",
    number: "02",
    title: "How technical do you want it?",
    options: [
      { id: "nocode", label: "No-Code Kit", hint: "Docs / Sheets + AI skills. Nothing to install." },
      { id: "builder", label: "Builder Kit", hint: "A ready-to-push GitHub repo: Python tools, scheduled reports, and checks on pull requests." },
    ],
  },
  {
    key: "ai",
    number: "03",
    title: "Which AI tool do you use most?",
    options: [
      { id: "claude", label: "Claude", hint: "Claude Project + ready-to-install SKILL.md folders." },
      { id: "chatgpt", label: "ChatGPT", hint: "Setup via a Custom GPT." },
      { id: "gemini", label: "Gemini", hint: "Setup via a Gemini Gem." },
    ],
  },
  {
    key: "bottleneck",
    number: "04",
    title: "What's your #1 bottleneck?",
    options: [
      { id: "getting-found", label: "Getting Found (SEO/AEO/AX)", hint: "Show up accurately in AI answers, and be usable by AI agents." },
      { id: "consistent-content", label: "Consistent Content", hint: "One 20-minute weekly habit, five pieces out." },
      { id: "product-launches", label: "Product Launches", hint: "Announcements that read like a story, not a changelog." },
    ],
  },
] as const satisfies readonly [
  Question<"business">,
  Question<"setup">,
  Question<"ai">,
  Question<"bottleneck">,
];

/** How many different kits the four questions can produce. */
export const COMBINATIONS = QUESTIONS.reduce((n, q) => n * q.options.length, 1);

export function labelFor<K extends keyof KitAnswers>(key: K, id: KitAnswers[K]): string {
  const q = QUESTIONS.find((q) => q.key === key)!;
  return (q.options as readonly Option<string>[]).find((o) => o.id === id)?.label ?? id;
}
