/* Local preview server that behaves like the Vercel deployment: clean URLs with trailing slash,
   the same security headers from vercel.json, and the /api/contact function. Usage: node scripts/serve.mjs [port] */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { ROOT } from "./lib/util.mjs";

const DIST = path.join(ROOT, "dist");
const PORT = Number(process.argv[2] || process.env.PORT || 3000);
const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
const globalHeaders = vercel.headers.find((h) => h.source === "/(.*)").headers;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".ico": "image/png", ".xml": "application/xml", ".txt": "text/plain" };

const { default: contactHandler } = await import(pathToFileURL(path.join(ROOT, "api/contact.js")).href);

async function readBody(req) {
  const chunks = []; for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString("utf8");
  const ct = req.headers["content-type"] || "";
  if (ct.includes("application/json")) { try { return JSON.parse(raw); } catch { return null; } }
  if (ct.includes("application/x-www-form-urlencoded")) return Object.fromEntries(new URLSearchParams(raw));
  return raw;
}

http.createServer(async (req, res) => {
  for (const h of globalHeaders) res.setHeader(h.key, h.value);
  const url = new URL(req.url, `http://${req.headers.host}`);
  let p = decodeURIComponent(url.pathname);

  if (p === "/api/contact") {
    req.body = await readBody(req);
    res.status = (c) => { res.statusCode = c; return res; };
    return contactHandler(req, res);
  }
  if (p.includes("..")) { res.statusCode = 400; return res.end("Bad request"); }
  let file = path.join(DIST, p);
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!p.endsWith("/")) { res.statusCode = 308; res.setHeader("Location", p + "/" + url.search); return res.end(); }
    file = path.join(file, "index.html");
  }
  if (!fs.existsSync(file)) {
    res.statusCode = 404; res.setHeader("Content-Type", TYPES[".html"]);
    return res.end(fs.readFileSync(path.join(DIST, "404.html")));
  }
  res.setHeader("Content-Type", TYPES[path.extname(file)] || "application/octet-stream");
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`ORVEXA preview running at http://localhost:${PORT}`));
