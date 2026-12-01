/**
 * Build-time only (Node). Reads every template in /content — including dotfiles
 * like builder-kit/.env.example and builder-kit/.github/ — into { path: text }.
 * The result is embedded in the page as JSON so the browser can zip it offline.
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const IGNORE = new Set([".DS_Store", "Thumbs.db", "__pycache__"]);

export const CONTENT_DIR = join(process.cwd(), "content");

export function loadContent(dir: string = CONTENT_DIR): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (d: string) => {
    for (const name of readdirSync(d).sort()) {
      if (IGNORE.has(name)) continue;
      const full = join(d, name);
      if (statSync(full).isDirectory()) walk(full);
      else out[relative(dir, full).split(sep).join("/")] = readFileSync(full, "utf8");
    }
  };
  walk(dir);
  return out;
}
