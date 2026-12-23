/* ORVEXA INNOVATIONS — static site build. No dependencies. Usage: node scripts/build.mjs */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT, readJSON, esc, isSet } from "./lib/util.mjs";
import { announceBar, header, footer } from "./lib/ui.mjs";
import home from "./pages/home.mjs";
import about from "./pages/about.mjs";
import services from "./pages/services.mjs";
import portfolio, { caseStudyPages } from "./pages/portfolio.mjs";
import processPage from "./pages/process.mjs";
import careers from "./pages/careers.mjs";
import contact from "./pages/contact.mjs";
import { privacy, terms, notFound } from "./pages/legal.mjs";

const DIST = path.join(ROOT, "dist");
const site = readJSON("content/site.json");

/* Site URL: explicit env > content/site.json > Vercel-provided URL > localhost */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
let siteUrl = process.env.SITE_URL || site.siteUrl || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000");
siteUrl = siteUrl.replace(/\/+$/, "");
const indexing = process.env.ALLOW_INDEXING ? process.env.ALLOW_INDEXING === "true" : site.indexing === true;

const ctx = {
  site,
  services: readJSON("content/services.json"),
  process: readJSON("content/process.json"),
  faqs: readJSON("content/faqs.json"),
  portfolio: readJSON("content/portfolio.json"),
  team: readJSON("content/team.json"),
  testimonials: readJSON("content/testimonials.json"),
  careers: readJSON("content/careers.json"),
  images: readJSON("content/images.json"),
};

/* ---- clean + copy static assets ---- */
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });
const copyDir = (from, to, skip = () => false) => {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (skip(e)) continue;
    const a = path.join(from, e.name), b = path.join(to, e.name);
    e.isDirectory() ? copyDir(a, b, skip) : fs.copyFileSync(a, b);
  }
};
copyDir(path.join(ROOT, "src/assets"), path.join(DIST, "assets"), (e) => e.name === "source" || e.name === ".gitkeep");
fs.mkdirSync(path.join(DIST, "css"), { recursive: true });
fs.mkdirSync(path.join(DIST, "js"), { recursive: true });
fs.copyFileSync(path.join(ROOT, "src/css/styles.css"), path.join(DIST, "css/styles.css"));
fs.copyFileSync(path.join(ROOT, "src/js/main.js"), path.join(DIST, "js/main.js"));
fs.copyFileSync(path.join(ROOT, "src/assets/icons/favicon-32.png"), path.join(DIST, "favicon.ico"));
fs.copyFileSync(path.join(ROOT, "_headers"), path.join(DIST, "_headers")); /* used by Cloudflare Pages; ignored elsewhere */
const hash = (f) => crypto.createHash("md5").update(fs.readFileSync(f)).digest("hex").slice(0, 8);
const cssV = hash(path.join(DIST, "css/styles.css"));
const jsV = hash(path.join(DIST, "js/main.js"));

/* ---- JSON-LD (only facts we actually have) ---- */
function orgLd() {
  const sameAs = Object.values(site.social).filter(isSet);
  const o = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization", "@id": `${siteUrl}/#organization`, name: site.name, url: siteUrl,
        logo: `${siteUrl}/assets/logo/orvexa-symbol-512.png`, slogan: site.slogan, description: site.description,
        ...(sameAs.length ? { sameAs } : {}),
        ...(isSet(site.contact.email) ? { email: site.contact.email } : {}),
      },
      { "@type": "WebSite", "@id": `${siteUrl}/#website`, url: siteUrl, name: site.name, publisher: { "@id": `${siteUrl}/#organization` } },
    ],
  };
  return o;
}

/* ---- layout ---- */
function layout(page) {
  const canonical = `${siteUrl}${page.path === "/404.html" ? "/" : page.path}`;
  const robots = indexing && !page.noindex ? "index, follow" : "noindex, nofollow";
  const ld = [...(page.jsonld ? [orgLd()] : []), ...(page.extraLd || [])];
  const ga = site.analytics.googleAnalyticsId;
  const gsc = site.analytics.googleSearchConsoleVerification;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="${robots}">
<meta name="theme-color" content="#0a0a0b">
<link rel="canonical" href="${esc(canonical)}">
${gsc ? `<meta name="google-site-verification" content="${esc(gsc)}">\n` : ""}<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${siteUrl}/assets/images/og-image.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:locale" content="${esc(site.locale)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${siteUrl}/assets/images/og-image.jpg">
<link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32.png">
<link rel="apple-touch-icon" href="/assets/icons/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/sora-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/styles.css?v=${cssV}">
${ld.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n")}
${ga ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${esc(ga)}"></script>\n<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${esc(ga)}');</script>` : ""}
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>
${announceBar(site)}
${header(site, page.current)}
<main id="main">
${page.body}
</main>
${footer(site, ctx.services)}
<script src="/js/main.js?v=${jsV}" defer></script>
</body>
</html>
`;
}

/* ---- pages ---- */
const pages = [home, about, services, portfolio, processPage, careers, contact, privacy, terms, notFound].map((fn) => fn(ctx));
pages.push(...caseStudyPages(ctx));
for (const p of pages) {
  const file = p.file ? path.join(DIST, p.file) : path.join(DIST, p.path, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, layout(p));
}

/* ---- SEO files ---- */
const sitemapPages = pages.filter((p) => !p.noindex && !p.file);
fs.writeFileSync(
  path.join(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPages
    .map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
fs.writeFileSync(
  path.join(DIST, "robots.txt"),
  indexing
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteUrl}/sitemap.xml\n`
    : `# Preview mode: indexing is OFF. Set "indexing": true in content/site.json (or ALLOW_INDEXING=true) when you go live.\nUser-agent: *\nDisallow: /\n`
);

console.log(`Built ${pages.length} pages → dist/  (siteUrl: ${siteUrl}, indexing: ${indexing ? "ON" : "OFF (preview)"})`);
