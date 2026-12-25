/** Links that open the page with answers already picked, e.g. /?for=infra&setup=builder */

import { QUESTIONS, type KitAnswers } from "./config";

const PARAMS: Record<keyof KitAnswers, string> = { business: "for", setup: "setup", ai: "ai", bottleneck: "focus" };

/** Only known option ids are returned. Anything else in the URL is ignored. */
export function fromQuery(search: string): Partial<KitAnswers> {
  const params = new URLSearchParams(search);
  return Object.fromEntries(QUESTIONS.flatMap((q) => {
    const value = params.get(PARAMS[q.key]);
    return q.options.some((o) => o.id === value) ? [[q.key, value]] : [];
  }));
}

export function toQuery(answers: Partial<KitAnswers>): string {
  const params = new URLSearchParams();
  for (const q of QUESTIONS) if (answers[q.key]) params.set(PARAMS[q.key], answers[q.key]!);
  return `?${params}`;
}
