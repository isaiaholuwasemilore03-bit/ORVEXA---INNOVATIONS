/* Generates responsive WebP variants (480 / 960 / 1600 px wide) for every JPG/PNG in src/assets/images,
   including subfolders. Original files are kept. Requires: npm install (sharp). Usage: npm run optimize-images */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { ROOT } from "./lib/util.mjs";

const DIR = path.join(ROOT, "src/assets/images");
const WIDTHS = [480, 960, 1600];
let made = 0;
async function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== "source") await walk(p); continue; }
    if (!/\.(jpe?g|png)$/i.test(e.name) || /-(480|960|1600)\./.test(e.name) || e.name === "og-image.jpg") continue;
    const base = p.replace(/\.[^.]+$/, "");
    const meta = await sharp(p).metadata();
    for (const w of WIDTHS) {
      if (meta.width && w > meta.width * 1.05 && w !== WIDTHS[0]) continue; // never upscale
      await sharp(p).resize({ width: Math.min(w, meta.width || w), withoutEnlargement: true }).webp({ quality: 78 }).toFile(`${base}-${w}.webp`);
      made++;
    }
    console.log(`✓ ${path.relative(DIR, p)}`);
  }
}
await walk(DIR);
console.log(`Done. ${made} WebP file(s) written. Run "npm run build" next.`);
