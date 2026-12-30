/**
 * Platform-independent contact form logic, shared by:
 *   - api/contact.js            (Vercel serverless function)
 *   - functions/api/contact.js  (Cloudflare Pages Function)
 * It validates a project enquiry or careers expression of interest and emails it via Resend.
 *
 * Environment variables (set in the hosting dashboard, never in the repo):
 *   RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL
 */

const LIMITS = { name: 120, company: 160, email: 200, phone: 40, country: 80, service: 120, budget: 60, area: 80, link: 300, message: 5000, contactMethod: 30 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map(); // best-effort rate limit, per warm instance only

const clean = (v, max) => String(v ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max);
const oneLine = (v) => v.replace(/[\r\n]+/g, " ");

const SCHEMAS = {
  project: {
    subject: "New project enquiry",
    required: ["name", "email", "country", "service", "message", "contactMethod"],
    optional: ["company", "phone", "budget"],
    labels: { name: "Name", company: "Company", email: "Email", phone: "Phone", country: "Country", service: "Service", budget: "Budget", contactMethod: "Preferred contact", message: "Project description" },
  },
  careers: {
    subject: "New expression of interest",
    required: ["name", "email", "area", "country", "message"],
    optional: ["link"],
    labels: { name: "Name", email: "Email", area: "Area of interest", country: "Country", link: "Link", message: "Introduction" },
  },
};

/**
 * @param {{method:string, body:any, origin?:string, host:string, ip?:string, env:Record<string,string|undefined>, fetchImpl?:typeof fetch}} input
 * @returns {Promise<{status:number, payload:object}>}
 */
export async function processContact({ method, body, origin, host, ip = "unknown", env, fetchImpl = globalThis.fetch }) {
  if (method !== "POST") return { status: 405, payload: { error: "Method not allowed." } };

  if (origin) {
    try { if (new URL(origin).host !== host) return { status: 403, payload: { error: "Forbidden." } }; }
    catch { return { status: 403, payload: { error: "Forbidden." } }; }
  }

  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
  if (recent.length >= 5) return { status: 429, payload: { error: "Too many submissions. Please try again in a few minutes." } };
  recent.push(now); hits.set(ip, recent);
  if (hits.size > 500) hits.clear();

  if (!body || typeof body !== "object") return { status: 400, payload: { error: "Invalid request." } };

  const tooFast = Number(body._elapsed) > 0 && Number(body._elapsed) < 800;
  if (clean(body.company_website, 50) !== "" || tooFast) return { status: 200, payload: { ok: true, message: "Thank you. Your message has been sent." } };

  const schema = SCHEMAS[body.type];
  if (!schema) return { status: 400, payload: { error: "Invalid request." } };

  const data = {}; const fields = {};
  for (const k of [...schema.required, ...schema.optional]) data[k] = clean(body[k], LIMITS[k] || 200);
  for (const k of schema.required) if (!data[k]) fields[k] = "This field is required.";
  if (data.email && !EMAIL_RE.test(data.email)) fields.email = "Please enter a valid email address.";
  if (data.message && data.message.length < 30) fields.message = "Please enter at least 30 characters.";
  if (data.link && !/^https?:\/\/\S+$/i.test(data.link)) fields.link = "Please enter a full link starting with http:// or https://";
  if (clean(body.consent, 10) !== "yes") fields.consent = "Please confirm to continue.";
  if (Object.keys(fields).length) return { status: 400, payload: { error: "Validation failed.", fields } };

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return { status: 503, payload: { error: "Online enquiries are not switched on for this preview yet. Please contact us by email or try again later." } };
  }

  const lines = Object.entries(schema.labels).filter(([k]) => data[k]).map(([k, label]) => `${label}: ${k === "message" ? "\n" + data[k] : data[k]}`);
  const fail = { status: 502, payload: { error: "We could not send your message just now. Please try again shortly." } };
  try {
    const r = await fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: [CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: oneLine(`${schema.subject} from ${data.name}`).slice(0, 200),
        text: `${lines.join("\n")}\n\n—\nSent via the MERQVANT website form.`,
      }),
    });
    if (!r.ok) { console.error("Resend error", r.status, await r.text().catch(() => "")); return fail; }
  } catch (e) {
    console.error("Send failed", e);
    return fail;
  }
  return { status: 200, payload: { ok: true, message: "Thank you. Your message has been sent. We will reply using your preferred contact method." } };
}
