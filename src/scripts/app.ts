import { QUESTIONS, type KitAnswers } from "../lib/config";
import { fromQuery, toQuery } from "../lib/share";
import { buildManifest, zipBaseName, zipFileName } from "../lib/manifest";
import { renderStartHere } from "../lib/start-here";
import { toTreeLines } from "../lib/tree";
import { buildZip } from "../lib/zip";

const KEYS = QUESTIONS.map((q) => q.key);
const STORAGE_KEY = "mos-kit-answers";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

function readAnswers(form: HTMLFormElement): Partial<KitAnswers> {
  const data = new FormData(form);
  const out: Partial<Record<keyof KitAnswers, string>> = {};
  for (const k of KEYS) {
    const v = data.get(k);
    if (typeof v === "string") out[k] = v;
  }
  return out as Partial<KitAnswers>;
}

const isComplete = (a: Partial<KitAnswers>): a is KitAnswers => KEYS.every((k) => a[k]);

export function mount() {
  const content: Record<string, string> = JSON.parse($("kit-content").textContent || "{}");
  const paths = Object.keys(content);
  const form = $<HTMLFormElement>("configurator");
  const tree = $<HTMLUListElement>("tree");
  const button = $<HTMLButtonElement>("download");
  let previous = new Set<string>();

  // Restore last answers for returning visitors (per-browser convenience only).
  // Stored values are only trusted if they exactly match a known option id.
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    if (saved && typeof saved === "object") {
      for (const q of QUESTIONS) {
        const value = (saved as Record<string, unknown>)[q.key];
        if (typeof value !== "string" || !q.options.some((o) => o.id === value)) continue;
        for (const input of form.querySelectorAll<HTMLInputElement>(`input[name="${q.key}"]`)) {
          if (input.value === value) input.checked = true;
        }
      }
    }
  } catch {}

  // A shared link such as /?for=infra&setup=builder wins over saved answers.
  const shared = fromQuery(location.search);
  for (const input of form.querySelectorAll<HTMLInputElement>("input[type=radio]")) {
    if (shared[input.name as keyof KitAnswers] === input.value) input.checked = true;
  }

  function render() {
    const answers = readAnswers(form);
    const manifest = buildManifest(answers, paths);
    const lines = toTreeLines(manifest);
    const current = new Set(lines.map((l) => l.path));

    tree.replaceChildren(
      ...lines.map((l) => {
        const li = document.createElement("li");
        const isNew = previous.size > 0 && !previous.has(l.path);
        li.className = isNew ? "tree-new" : "";
        const prefix = document.createElement("span");
        prefix.className = "text-panel-muted";
        prefix.textContent = l.prefix;
        const name = document.createElement("span");
        name.textContent = l.name;
        if (l.isDir) name.className = "font-bold text-white";
        else if (l.name === "START_HERE.md") name.className = "text-red font-bold";
        li.append(prefix, name);
        return li;
      }),
    );
    previous = current;

    $("file-count").textContent = String(manifest.length);
    const remaining = KEYS.filter((k) => !answers[k]).length;

    if (answers.business && answers.setup) {
      $("tree-root").textContent = `${zipBaseName(answers as KitAnswers)}/`;
    }

    $("share").hidden = !isComplete(answers);
    if (isComplete(answers)) {
      button.disabled = false;
      $("download-label").textContent = "Download my kit (.zip)";
      $("zip-name").textContent = zipFileName(answers);
      $("start-here").textContent = renderStartHere(answers, content);
      $<HTMLAnchorElement>("share-link").href = `/${toQuery(answers)}#build`;
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(answers)); } catch {}
    } else {
      button.disabled = true;
      $("download-label").textContent = `Answer ${remaining} more to download`;
      $("zip-name").textContent = "";
      $("start-here").textContent = "Answer all 4 questions to generate your START_HERE.md.";
    }
  }

  form.addEventListener("change", render);

  button.addEventListener("click", async () => {
    const answers = readAnswers(form);
    if (!isComplete(answers)) return;
    const label = $("download-label");
    button.disabled = true;
    label.textContent = "Assembling…";
    try {
      const blob = await buildZip(answers, content);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = zipFileName(answers);
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      const done = $("done");
      done.hidden = false;
      done.focus({ preventScroll: true });
      done.scrollIntoView({ block: "nearest", behavior: "smooth" });
      label.textContent = "Download again";
    } catch (err) {
      console.error(err);
      label.textContent = "Something broke. Try again?";
    } finally {
      button.disabled = false;
    }
  });

  render();
}
