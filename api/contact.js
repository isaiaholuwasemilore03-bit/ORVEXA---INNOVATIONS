/** POST /api/contact — Vercel serverless function. Logic lives in lib/contact-core.js (shared with Cloudflare). */
import { processContact } from "../lib/contact-core.js";

function parseBody(req) {
  const b = req.body;
  if (b && typeof b === "object") return b;
  if (typeof b === "string") { try { return JSON.parse(b); } catch { return null; } }
  return null;
}

export default async function handler(req, res) {
  const { status, payload } = await processContact({
    method: req.method,
    body: parseBody(req),
    origin: req.headers.origin,
    host: req.headers.host,
    ip: String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim(),
    env: process.env,
  });
  if (status === 405) res.setHeader("Allow", "POST");
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  return res.end(JSON.stringify(payload));
}
