import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const readJSON = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), "utf8"));

export const esc = (s = "") =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** A config value counts as "set" only if it is non-empty and not a [PLACEHOLDER] token. */
export const isSet = (v) => typeof v === "string" && v.trim() !== "" && !v.trim().startsWith("[");

export const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function placeholderText(v) {
  return `<em class="placeholder-value" title="Placeholder: replace in content/site.json">${esc(v || "[TO_BE_ADDED]")}</em>`;
}
