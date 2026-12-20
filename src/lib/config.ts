/**
 * The 4 configurator questions. Option ids are stable identifiers used by the
 * manifest rules, zip file name, and START_HERE partial lookup.
 */

export type BusinessType = "local" | "startup" | "creator" | "infra" | "lab";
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
    title: "What kind of business is this for?",
    options: [
      { id: "local", label: "Local / Service Business", hint: "Adds Google Business Profile + agent-ready listings, review scripts, LocalBusiness schema." },
      { id: "startup", label: "Startup / Tech", hint: "Adds the launch kit, comparison pages, and agent-ready docs + pricing playbook." },
      { id: "creator", label: "Solo Creator", hint: "Adds an entity + citation checklist and Person schema so AI tools cite you." },
      { id: "infra", label: "AI Infra / Dev Tools", hint: "Adds benchmark claim checks, technical launches, a Hugging Face audit and strategy, and a worked example." },
      { id: "lab", label: "AI Research Lab", hint: "Adds a research scout for new papers and gaps, a claims ledger, model releases, and a worked example." },
    ],
  },
  {
    key: "setup",
    number: "02",
    title: "How technical do you want it?",
    options: [
      { id: "nocode", label: "No-Code Kit", hint: "Docs / Sheets + AI skills. Nothing to install." },
      { id: "builder", label: "Builder Kit", hint: "Adds a GitHub repo: Python trend radar, AX site audit, weekly Action." },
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
