/**
 * Cloudflare Workers entry (used by `wrangler deploy`). Serves the built site from ./dist
 * (static assets) and handles POST /api/contact with the same shared logic as Vercel/Pages.
 */
import { onRequest } from "../functions/api/contact.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return onRequest({ request, env });
    return env.ASSETS.fetch(request);
  },
};
