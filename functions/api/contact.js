/**
 * POST /api/contact — Cloudflare Pages Function. Logic lives in lib/contact-core.js (shared with Vercel).
 * Set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL under
 * Cloudflare → Workers & Pages → your project → Settings → Variables and Secrets (mark the API key as a Secret).
 */
import { processContact } from "../../lib/contact-core.js";

export async function onRequest({ request, env }) {
  let body = null;
  if (request.method === "POST") { try { body = await request.json(); } catch { body = null; } }
  const { status, payload } = await processContact({
    method: request.method,
    body,
    origin: request.headers.get("Origin") || undefined,
    host: new URL(request.url).host,
    ip: request.headers.get("CF-Connecting-IP") || "unknown",
    env,
  });
  const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
  if (status === 405) headers.Allow = "POST";
  return new Response(JSON.stringify(payload), { status, headers });
}
