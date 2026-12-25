/**
 * Builds the tailored START_HERE.md from partials in /content/_start-here.
 * Partials support one tiny directive so copy stays honest about what's in the zip:
 *   {{#if 04-launch-kit}} ...shown only if that folder ships... {{/if}}
 *   {{#if !04-launch-kit}} ...shown only if it doesn't... {{/if}}
 *   {{#if business:local}} ...shown only for that answer (any KitAnswers key)... {{/if}}
 *   {{#if business:startup|infra}} ...shown for any of these answers... {{/if}}
 *   {{#if business:lab&setup:builder}} ...shown only when every part is true... {{/if}}
 * Blocks don't nest.
 */

import { labelFor, type KitAnswers } from "./config";
import { selectModules, selectedFolders, skillRefs } from "./manifest";

const IF_BLOCK = /\{\{#if ([^}]+)\}\}\n?([\s\S]*?)\{\{\/if\}\}\n?/g;

export function applyConditionals(
  text: string,
  folders: Set<string>,
  answers: Partial<KitAnswers> = {},
): string {
  const isTrue = (condition: string) => {
    const negated = condition.startsWith("!");
    const [name, value] = condition.replace("!", "").split(":");
    const hit = value === undefined
      ? folders.has(name)
      : value.split("|").includes(answers[name as keyof KitAnswers] ?? "");
    return hit !== negated;
  };
  return text.replace(IF_BLOCK, (_m, conditions: string, body: string) => {
    return conditions.split("&").every(isTrue) ? body : "";
  }).replace(/\n{3,}/g, "\n\n");
}

export const partialPaths = (a: Pick<KitAnswers, "ai" | "bottleneck">) => ({
  ai: `_start-here/ai-tools/setup-${a.ai}.md`,
  bottleneck: `_start-here/bottlenecks/${a.bottleneck}.md`,
  aeoAx: "_start-here/aeo-ax.md",
  quickLook: "_start-here/quick-look.md",
  keepRunning: "_start-here/keep-running.md",
});

export function renderStartHere(answers: KitAnswers, content: Record<string, string>): string {
  const folders = selectedFolders(answers);
  const paths = partialPaths(answers);
  const read = (p: string) => {
    const text = content[p];
    if (text === undefined) throw new Error(`Missing START_HERE partial: ${p}`);
    return applyConditionals(text, folders, answers).trim();
  };

  const quickLook = read(paths.quickLook);
  const modules = selectModules(answers)
    .map((m) => `- **${m.topLevel ? "Top level" : `\`${m.folder}/\``}:** ${m.description}`)
    .join("\n");

  const doc = [
    "# START HERE — Your Marketing OS",
    "",
    `Built for: **${labelFor("business", answers.business)}** · **${labelFor("setup", answers.setup)}** · **${labelFor("ai", answers.ai)}** · bottleneck: **${labelFor("bottleneck", answers.bottleneck)}**`,
    "",
    "Setup takes about 30 minutes. After that the system runs on roughly 20 minutes a week.",
    "",
    ...(quickLook ? [quickLook, ""] : []),
    read(paths.ai),
    "",
    read(paths.bottleneck),
    "",
    // The Getting Found plan already covers the AEO + AX baseline in depth.
    ...(answers.bottleneck === "getting-found" ? [] : [read(paths.aeoAx), ""]),
    read(paths.keepRunning),
    "",
    "## What's in your kit",
    "",
    modules,
    "",
    "## The three rules",
    "",
    "1. **AI drafts. You approve.** Nothing goes out without a human pass through `01-foundation/approval-checklist.md`.",
    "2. **Never invent facts.** Missing price, date, or claim? The draft says `[CONFIRM FACT]` until you fill it.",
    "3. **Markdown is the source of truth.** Edit the files in this kit, then re-upload. Your AI tool is a reader, not the archive.",
    "",
    "---",
    "",
    "Built by Travis Zane — https://traviszane.com. Free to use and adapt under the MIT License: https://github.com/traviszane/marketing-os-kit/blob/main/LICENSE",
    "",
  ].join("\n");
  return skillRefs(doc, answers);
}
