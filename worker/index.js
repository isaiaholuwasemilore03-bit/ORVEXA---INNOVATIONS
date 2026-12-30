/**
 * Cloudflare Worker entry for MERQVANT's static site and contact endpoint.
 * The contact form remains inactive until the three Resend variables are
 * configured in Cloudflare Settings → Variables and Secrets.
 */
import { processContact } from "../lib/contact-core.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      let body = null;
      if (request.method === "POST") {
        try { body = await request.json(); } catch { body = null; }
      }
      const { status, payload } = await processContact({
        method: request.method,
        body,
        origin: request.headers.get("Origin") || undefined,
        host: url.host,
        ip: request.headers.get("CF-Connecting-IP") || "unknown",
        env,
      });
      const headers = {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      };
      if (status === 405) headers.Allow = "POST";
      return new Response(JSON.stringify(payload), { status, headers });
    }

    return env.ASSETS.fetch(request);
  },
};
