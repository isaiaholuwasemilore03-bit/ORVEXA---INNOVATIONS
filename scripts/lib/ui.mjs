import fs from "node:fs";
import path from "node:path";
import { ROOT, esc, isSet, placeholderText } from "./util.mjs";
import { blueprintArt, projectArt, silhouette } from "./art.mjs";

export const NAV = [
  { href: "/", label: "Home", key: "home" },
  { href: "/services/", label: "Services", key: "services" },
  { href: "/global-reach/", label: "Global Reach", key: "global-reach" },
  { href: "/about/", label: "About Us", key: "about" },
  { href: "/portfolio/", label: "Portfolio", key: "portfolio" },
  { href: "/process/", label: "Our Process", key: "process" },
  { href: "/contact/", label: "Contact", key: "contact" },
];

/* ---------- icons ---------- */
const svgI = (inner, cls = "service-icon") =>
  `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
export const heroIcons = {
  monitor: svgI('<rect x="4" y="6" width="24" height="17" rx="1"/><path d="M16 23v5M10 28h12"/>'),
  layers: svgI('<path d="M16 4 28 11 16 18 4 11zM4 16l12 7 12-7M4 21l12 7 12-7"/>'),
  bars: svgI('<path d="M7 28v-8M16 28V13M25 28V6" stroke-width="4"/>'),
};
export const serviceIcons = {
  web: svgI('<rect x="3.5" y="5.5" width="25" height="21"/><path d="M3.5 11.5h25M8 8.5h.01M11.5 8.5h.01M9 17h8M9 21h14"/>'),
  store: svgI('<path d="M6 11h20l-1.5 16h-17zM11 11V9a5 5 0 0 1 10 0v2"/><path d="M12 17c1 2 7 2 8 0"/>'),
  search: svgI('<circle cx="14" cy="14" r="8.5"/><path d="M20.5 20.5 28 28M14 10v8M10 14h8"/>'),
  code: svgI('<path d="M11 9 4 16l7 7M21 9l7 7-7 7M18 6l-4 20"/>'),
  megaphone: svgI('<path d="M5 13v6h5l11 6V7L10 13zM25 12v8M10 19l2 7h3l-1.5-5"/>'),
  pin: svgI('<path d="M16 28S6 18.5 6 12.5a10 10 0 0 1 20 0C26 18.5 16 28 16 28z"/><circle cx="16" cy="12.5" r="3.5"/>'),
};
const socialSvg = (inner) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
export const socialIcons = {
  facebook: socialSvg('<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>'),
  instagram: socialSvg('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
  linkedin: socialSvg('<path d="M4 9h4v11H4zM10 9h4v1.6c.7-1.1 2-1.9 3.6-1.9 3 0 3.4 2 3.4 4.5V20h-4v-6c0-1.3-.4-2-1.4-2-1.2 0-2 .9-2 2.3V20h-3.6zM6 4.2a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"/>'),
  youtube: socialSvg('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9.5 5 2.5-5 2.5z"/>'),
  tiktok: socialSvg('<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.3 2.6 2 4.4 5 4.6"/>'),
};
const SOCIAL_LABEL = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", youtube: "YouTube", tiktok: "TikTok" };

/** Renders every configured network. Networks with an empty value are omitted; [PLACEHOLDER] values render as a disabled icon. */
export function socialLinks(site) {
  const out = [];
  for (const [key, label] of Object.entries(SOCIAL_LABEL)) {
    const v = site.social[key];
    if (v === undefined || v === "") continue;
    if (isSet(v)) {
      out.push(`<a href="${esc(v)}" target="_blank" rel="noopener noreferrer" aria-label="ORVEXA on ${label} (opens in a new tab)">${socialIcons[key]}</a>`);
    } else {
      out.push(`<span class="off" role="img" aria-label="${label} link not added yet" title="${label}: link to be added">${socialIcons[key]}</span>`);
    }
  }
  return `<div class="social">${out.join("")}</div>`;
}

/* ---------- images ---------- */
const imgDir = path.join(ROOT, "src/assets/images");
/** Returns <picture>/<img> for a real image path (relative to assets/images), with srcset when optimized variants exist. */
export function pictureTag(src, alt, { sizes = "(min-width: 1000px) 50vw, 100vw", eager = false } = {}) {
  const base = src.replace(/\.[a-z0-9]+$/i, "");
  const variants = [480, 960, 1600].filter((w) => fs.existsSync(path.join(imgDir, `${base}-${w}.webp`)));
  const attrs = `alt="${esc(alt || "")}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"`;
  const img = `<img src="/assets/images/${esc(src)}" ${attrs}>`;
  if (!variants.length) return img;
  const srcset = variants.map((w) => `/assets/images/${esc(base)}-${w}.webp ${w}w`).join(", ");
  return `<picture><source type="image/webp" srcset="${srcset}" sizes="${sizes}">${img}</picture>`;
}

/** Editable image slot: shows the configured image, otherwise an on-brand placeholder. */
export function slot(images, name, { ratio = "4 / 3", sizes } = {}) {
  const s = images.slots[name] || {};
  if (s.src) return `<div class="media" style="aspect-ratio:${ratio}">${pictureTag(s.src, s.alt, { sizes })}</div>`;
  return `<div class="media" style="aspect-ratio:${ratio}" role="img" aria-label="${esc(s.placeholderAlt || "Placeholder for an image to be added")}">${blueprintArt()}<span class="ph-label">Image placeholder · ${esc(name)}</span></div>`;
}

/* ---------- announcement bar, header, footer ---------- */
export function announceBar(site) {
  const group = (hidden) =>
    `<div class="announce-group"${hidden ? ' aria-hidden="true"' : ""}>${site.announcements.map((m) => `<span class="announce-item">${esc(m)}</span>`).join("")}</div>`;
  return `<div class="announce security-announce" data-announce role="region" aria-label="Security notice">
  <div class="announce-viewport"><div class="announce-track">${group(false)}${group(true)}</div></div>
  <button type="button" class="announce-toggle" data-announce-toggle aria-pressed="false" aria-label="Pause scrolling announcements">
    <svg class="i-pause" width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><rect x="1.5" y="1" width="2.4" height="8"/><rect x="6.1" y="1" width="2.4" height="8"/></svg>
    <svg class="i-play" width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true"><path d="M2 1l7 4-7 4z"/></svg>
  </button>
</div>`;
}

export function header(site, current) {
  const links = NAV.map((n) => `<li><a href="${n.href}"${n.key === current ? ' aria-current="page"' : ""}>${esc(n.label)}</a></li>`).join("");
  return `${announceBar(site)}<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(site.name)} — home">
      <img src="/assets/logo/orvexa-symbol-96.png" srcset="/assets/logo/orvexa-symbol-96.png 1x, /assets/logo/orvexa-symbol-192.png 2x" width="46" height="33" alt="">
      <span class="brand-text"><strong>ORVEXA</strong><span>INNOVATIONS</span></span>
    </a>
    <nav class="primary-nav" id="primary-nav" aria-label="Main">
      <ul class="nav-list">${links}</ul>
      <a class="btn btn-primary mobile-only" href="/contact/#enquiry">Start a Project <span class="arrow"></span></a>
    </nav>
    <div class="header-cta">
      <a class="btn btn-primary" href="/contact/#enquiry">Start a Project <span class="arrow"></span></a>
      <button class="menu-toggle" type="button" data-menu-toggle aria-expanded="false" aria-controls="primary-nav" aria-label="Open menu"><span></span></button>
    </div>
  </div>
</header>`;
}

export function contactLine(label, v, kind, site) {
  if (!isSet(v)) return placeholderText(v);
  if (kind === "email") return `<a href="mailto:${esc(v)}">${esc(v)}</a>`;
  if (kind === "tel") return `<a href="tel:${esc(v.replace(/[^+\d]/g, ""))}">${esc(v)}</a>`;
  if (kind === "wa") return isSet(site.contact.whatsappLink) ? `<a href="${esc(site.contact.whatsappLink)}" target="_blank" rel="noopener noreferrer">${esc(v)}</a>` : esc(v);
  return esc(v);
}

export function footer(site, services) {
  const nav = NAV.map((n) => `<li><a href="${n.href}">${esc(n.label)}</a></li>`).join("");
  const svc = services.map((s) => `<li><a href="/services/#${s.id}">${esc(s.title)}</a></li>`).join("");
  const c = site.contact;
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div>
        <img class="footer-logo" src="/assets/logo/orvexa-logo-full-360.webp" width="360" height="78" alt="${esc(site.name)} — ${esc(site.slogan)}" loading="lazy">
        <p class="footer-about">${esc(site.description)}</p>
        ${Object.values(site.social).some(isSet) ? socialLinks(site) : ""}
      </div>
      <div><h2>Explore</h2><ul>${nav}</ul></div>
      <div><h2>Services</h2><ul>${svc}</ul></div>
      <div class="footer-contact"><h2>Contact</h2>
        <ul>
          ${[["Email", c.email, "email"], ["WhatsApp", c.whatsapp, "wa"]].filter(([, v]) => isSet(v)).map(([l, v, k]) => `<li>${l}: ${contactLine(k, v, k, site)}</li>`).join("")}
          <li><a href="/contact/#enquiry">Send us an enquiry</a></li>
          <li>${esc(isSet(c.address) ? c.address : "Working remotely with clients internationally")}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} ${isSet(site.legalName) ? esc(site.legalName) : esc(site.name)}. All rights reserved.</span>
      <nav aria-label="Legal"><a href="/privacy/">Privacy Policy</a><a href="/terms/">Terms and Conditions</a></nav>
    </div>
  </div>
</footer>`;
}

/* ---------- shared blocks ---------- */
export const arrow = '<span class="arrow" aria-hidden="true"></span>';

export function faq(items, dark = false) {
  return `<div class="faq">${items.map((f) => `<details><summary>${esc(f.q)}</summary><div class="answer"><p>${esc(f.a)}</p></div></details>`).join("")}</div>`;
}

export function cta({ title = "Let's Build What's Next.", text = "Have an idea, a business challenge or a digital project in mind? Let's explore how ORVEXA can help.", button = "Start a Project", href = "/contact/#enquiry", mark = "" } = {}) {
  return `<section class="section cta on-dark" aria-labelledby="cta-title">
  <div class="cta-mark" aria-hidden="true">${mark}</div>
  <div class="container reveal">
    <span class="eyebrow">Start a project</span>
    <h2 class="display" id="cta-title">${esc(title)}</h2>
    <p class="lead">${esc(text)}</p>
    <div class="btn-row" style="margin-top:2.2rem"><a class="btn btn-primary" href="${href}">${esc(button)} ${arrow}</a></div>
  </div>
</section>`;
}

export function pageHero({ eyebrow, title, lead, crumb, mark }) {
  return `<section class="page-hero on-dark">
  <div class="page-hero-mark" aria-hidden="true">${mark}</div>
  <div class="container">
    <p class="breadcrumb"><a href="/">Home</a> &nbsp;/&nbsp; ${esc(crumb || eyebrow)}</p>
    <span class="eyebrow">${esc(eyebrow)}</span>
    <h1 class="h1" style="max-width:15em">${title}</h1>
    ${lead ? `<p class="lead" style="max-width:38em">${esc(lead)}</p>` : ""}
  </div>
</section>`;
}

/* ---------- portfolio tile ---------- */
export function projectLink(p) {
  if (p.placeholder) return null;
  if (p.caseStudy) return { href: `/portfolio/${p.slug}/`, external: false };
  if (isSet(p.url)) return { href: p.url, external: true };
  return null;
}
export function projectTile(p, idx, { span = "w-6", ratio = "", anchor = true } = {}) {
  const link = projectLink(p);
  const desktopScreen = p.cover
    ? pictureTag(p.cover, p.coverAlt || `${p.title} desktop website preview`, { sizes: "(min-width: 760px) 55vw, 100vw" })
    : projectArt(idx);
  const preview = p.cover
    ? `<div class="shot">${desktopScreen}</div>`
    : `<div class="shot shot-empty">${desktopScreen}<span class="preview-note">Website screenshot to be added</span></div>`;
  const status = p.placeholder
    ? `<span class="work-status">Project ${p.number} · details to be added</span>`
    : link
    ? `<span class="work-status live">${link.external ? "View live project ↗" : "Read case study →"}</span>`
    : `<span class="work-status">Details coming soon</span>`;
  const inner = `${preview}
    <div class="work-meta"><h3>${esc(p.title)}</h3><span class="cat">${esc(p.category)}</span></div>
    <p class="work-desc">${esc(p.description)}</p>${status}`;
  const cls = `work-tile ${span} ${ratio}`.trim();
  const data = `data-category="${esc(p.category)}"`;
  if (link) {
    const ext = link.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a class="${cls} reveal" href="${esc(link.href)}"${ext} ${data}>${inner}</a>`;
  }
  return `<article class="${cls} reveal" ${data}${anchor ? ` id="${esc(p.slug)}"` : ""}>${inner}</article>`;
}

export function formFields(opts = {}) {
  /* tiny helpers for building accessible fields */
  const f = (id, label, { type = "text", required = false, optional = false, autocomplete = "", min = 0, ph = "" } = {}) => `
  <div class="field">
    <label for="${id}">${label}${optional ? ' <span class="opt">(optional)</span>' : ""}</label>
    <input id="${id}" name="${id}" type="${type}"${required ? " required" : ""}${autocomplete ? ` autocomplete="${autocomplete}"` : ""}${min ? ` data-min="${min}"` : ""}${ph ? ` placeholder="${esc(ph)}"` : ""} aria-describedby="${id}-err">
    <p class="error" id="${id}-err"></p>
  </div>`;
  const sel = (id, label, options, { required = false, optional = false, placeholder = "Select…" } = {}) => `
  <div class="field">
    <label for="${id}">${label}${optional ? ' <span class="opt">(optional)</span>' : ""}</label>
    <select id="${id}" name="${id}"${required ? " required" : ""} aria-describedby="${id}-err"><option value="">${esc(placeholder)}</option>${options.map((o) => `<option>${esc(o)}</option>`).join("")}</select>
    <p class="error" id="${id}-err"></p>
  </div>`;
  const area = (id, label, { required = false, min = 0, rows = 6 } = {}) => `
  <div class="field">
    <label for="${id}">${label}</label>
    <textarea id="${id}" name="${id}" rows="${rows}"${required ? " required" : ""}${min ? ` data-min="${min}"` : ""} aria-describedby="${id}-err"></textarea>
    <p class="error" id="${id}-err"></p>
  </div>`;
  const consent = (id = "consent") => `
  <div class="check field">
    <input type="checkbox" id="${id}" name="${id}" value="yes" required aria-describedby="${id}-err">
    <label for="${id}" style="text-transform:none;letter-spacing:0;font-family:var(--font-body);font-size:.92rem">I agree that ORVEXA may use these details to respond to my enquiry, as described in the <a href="/privacy/">Privacy Policy</a>.</label>
    <p class="error" id="${id}-err" style="width:100%"></p>
  </div>`;
  const honeypot = `<div class="hp" aria-hidden="true"><label>Leave this field empty <input type="text" name="company_website" tabindex="-1" autocomplete="off"></label></div>`;
  return { f, sel, area, consent, honeypot };
}
