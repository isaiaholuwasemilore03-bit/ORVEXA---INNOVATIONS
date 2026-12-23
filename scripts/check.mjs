/* Static QA: every internal link, anchor, image and asset reference in dist/ must resolve. Usage: node scripts/check.mjs */
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./lib/util.mjs";

const DIST = path.join(ROOT, "dist");
const htmlFiles = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : p.endsWith(".html") && htmlFiles.push(p); } })(DIST);

const resolveFile = (urlPath) => {
  let p = path.join(DIST, decodeURIComponent(urlPath));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, "index.html");
  return fs.existsSync(p) ? p : null;
};
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) idsCache.set(file, new Set([...fs.readFileSync(file, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return idsCache.get(file);
};

let errors = 0, checked = 0;
const fail = (from, msg) => { errors++; console.error(`✗ ${path.relative(DIST, from)}: ${msg}`); };
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const here = "/" + path.relative(DIST, path.dirname(file)).replace(/\\/g, "/");
  // duplicate ids
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const dup = ids.filter((x, i) => ids.indexOf(x) !== i);
  if (dup.length) fail(file, `duplicate id(s): ${[...new Set(dup)].join(", ")}`);
  // h1 count
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fail(file, `expected exactly one <h1>, found ${h1}`);
  // images without alt
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt=/.test(m[0])) fail(file, `img without alt: ${m[0].slice(0, 80)}`);
  // links, srcs
  for (const m of html.matchAll(/\s(?:href|src|srcset|action)="([^"]+)"/g)) {
    const values = m[0].trim().startsWith("srcset") ? m[1].split(",").map((s) => s.trim().split(/\s+/)[0]) : [m[1]];
    for (let v of values) {
      if (/^(https?:|mailto:|tel:|data:|#?$)/.test(v) && !v.startsWith("#")) continue;
      checked++;
      const [rawPath, hash] = v.split("#");
      const [urlPath] = rawPath.split("?");
      const target = urlPath === "" ? file : resolveFile(urlPath.startsWith("/") ? urlPath : path.posix.join(here, urlPath));
      if (!target) { fail(file, `broken link/asset → ${v}`); continue; }
      if (hash && target.endsWith(".html") && !idsOf(target).has(hash)) fail(file, `missing anchor → ${v}`);
    }
  }
  // external links should be safe
  for (const m of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) if (!/rel="[^"]*noopener/.test(m[0])) fail(file, `target=_blank without noopener: ${m[0].slice(0, 80)}`);
}
console.log(`${htmlFiles.length} pages, ${checked} internal references checked, ${errors} problem(s).`);
process.exit(errors ? 1 : 0);
