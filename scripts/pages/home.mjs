import { esc } from "../lib/util.mjs";
import { silhouette } from "../lib/art.mjs";
import { serviceIcons, heroIcons, slot, projectTile, cta, arrow } from "../lib/ui.mjs";

export function teamPreview(ctx, { dark = true, heading = true } = {}) {
  const { team } = ctx;
  const cards = team.members.filter((m) => !m.placeholder).map((m) => {
    const photo = m.photo
      ? `<div class="media"><img src="/assets/images/team/${esc(m.photo)}" alt="${esc(m.photoAlt || m.name)}" loading="lazy" decoding="async"></div>`
      : `<div class="media"><div class="silhouette">${silhouette}</div><span class="ph-label">Photo to be added</span></div>`;
    const name = m.name ? esc(m.name) : "Name to be added";
    const badge = m.placeholder
      ? `<span class="badge">Role slot · not yet filled</span>`
      : `<span class="badge">${m.relationship === "collaborator" ? "Independent collaborator" : "ORVEXA team member"}</span>`;
    return `<li class="member reveal">${photo}<h3>${name}</h3><span class="role">${esc(m.role)}</span>${m.bio ? `<p class="bio">${esc(m.bio)}</p>` : ""}${badge}</li>`;
  }).join("");
  return cards ? `<ul class="team-grid">${cards}</ul>` : "";
}

export function testimonialBlock(ctx) {
  const { testimonials, site } = ctx;
  const anySample = testimonials.items.some((t) => t.sample);
  const items = testimonials.items.map((t) => {
    const initials = t.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("");
    const av = t.photo ? `<img src="/assets/images/testimonials/${esc(t.photo)}" alt="${esc(t.name)}" loading="lazy">` : t.logo ? `<img src="/assets/images/testimonials/${esc(t.logo)}" alt="${esc(t.company)} logo" loading="lazy">` : esc(initials);
    return `<figure class="quote reveal" style="margin:0">${t.sample ? '<span class="sample-tag">Sample content · not a real review</span>' : ""}
      <blockquote>“${esc(t.quote)}”</blockquote>
      <footer><span class="avatar" aria-hidden="true">${av}</span><div class="who"><strong>${esc(t.name)}</strong><span>${esc(t.role)}, ${esc(t.company)}</span>${t.project ? `<span>Project: ${esc(t.project)}</span>` : ""}</div></footer></figure>`;
  }).join("");
  return { anySample, html: `<div class="quotes">${items}</div>` };
}

export default function home(ctx) {
  const { site, services, process: proc, portfolio, images } = ctx;
  const featured = portfolio.projects.filter((p) => p.featured).slice(0, 3);
  const tiles = featured.map((p, i) => projectTile(p, portfolio.projects.indexOf(p), { span: i === 0 ? "w-12 lead-tile" : "w-6", anchor: false })).join("");
  const tm = testimonialBlock(ctx);
  const art = { "web-design": "web-design", ecommerce: "ecommerce", seo: "seo", software: "software", marketing: "marketing", visibility: "visibility" };
  const pillars = [
    ["monitor", "Website Design", "& Development"],
    ["layers", "Brand Identity", "& Digital Strategy"],
    ["bars", "Business Growth", "& Online Presence"],
  ];

  const body = `
<section class="hero hero-gold on-dark" aria-labelledby="hero-title">
  <picture class="hero-bg"><source media="(max-width: 700px)" srcset="/assets/images/hero/gold-mobile.webp"><img src="/assets/images/hero/gold.webp" srcset="/assets/images/hero/gold-1100.webp 1100w, /assets/images/hero/gold.webp 1672w" sizes="100vw" width="1672" height="941" alt="" fetchpriority="high"></picture>
  <div class="container hero-layout">
    <div class="hero-copy reveal"><span class="eyebrow">Digital innovation · Technology · Business growth</span>
      <h1 id="hero-title">Digital experiences that <span class="gold-word">move business forward.</span></h1>
      <p class="lead">We design, build and improve the digital tools businesses need to connect with customers, work smarter and grow with confidence.</p>
      <div class="btn-row"><a class="btn btn-primary" href="/contact/#enquiry">Let's Build What's Next ${arrow}</a><a class="btn btn-ghost" href="/portfolio/">Explore Our Work</a></div>
      <div class="hero-meta"><span>Strategy-led</span><span>Built around your goals</span><span>Designed for what's next</span></div>
    </div>
    <div class="hero-visual reveal" aria-hidden="true"><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div><div class="hero-monogram">X</div><div class="hero-visual-caption"><span>ORVEXA / 01</span><span>Building What's Next.</span></div></div>
  </div>
</section>

<section class="intro-strip on-dark"><div class="container intro-strip-inner"><span>From first idea</span><i></i><span>To digital experience</span><i></i><span>To business momentum</span></div></section>

<section class="section on-light" aria-labelledby="intro-title"><div class="container split even middle">
  <div class="reveal framed">${slot(images, "home-intro", { ratio: "4 / 3" })}</div>
  <div class="reveal"><span class="eyebrow">The ORVEXA approach</span><h2 class="h2" id="intro-title">Good technology should make progress feel possible.</h2>
    <p class="lead" style="color:var(--ink)">We bring design, technology and practical business thinking together to create digital experiences with a clear purpose.</p>
    <p>From a first website to a more connected digital operation, we focus on what your business needs now—and what will help it take its next step.</p>
    <a class="link-arrow" href="/about/">Get to know ORVEXA →</a>
  </div>
</div></section>

<section class="section on-paper" aria-labelledby="services-title" id="services-overview"><div class="container">
  <div class="section-head row reveal"><div><span class="eyebrow">What we do</span><h2 class="h2" id="services-title">The capabilities to build, connect and grow.</h2><p class="lead">A considered set of digital services, brought together around your goals.</p></div><a class="link-arrow" href="/services/">Explore all services →</a></div>
  <div class="service-cards">${services.map((s) => `<a class="service-card reveal" href="/services/#${s.id}"><div class="pic"><img src="/assets/images/art/${art[s.id] || "architecture"}.webp" alt="" width="1200" height="900" loading="lazy" decoding="async"></div><div class="body"><span class="num">${s.number} / Capability</span><h3>${esc(s.title)}</h3><p>${esc(s.short)}</p><span class="more">Discover service <b>↗</b></span></div></a>`).join("")}</div>
</div></section>

<section class="section on-dark" aria-labelledby="work-title"><div class="container">
  <div class="section-head row reveal"><div><span class="eyebrow">Selected work</span><h2 class="h2" id="work-title">Ideas made tangible.</h2><p class="lead">A look at projects and work in progress. We only describe confirmed work and supplied details.</p></div><a class="btn btn-ghost" href="/portfolio/">View the portfolio ${arrow}</a></div>
  <div class="work-grid">${tiles}</div>
</div></section>

<section class="section on-light" aria-labelledby="process-title"><div class="container">
  <div class="section-head row reveal"><div><span class="eyebrow">A clear way forward</span><h2 class="h2" id="process-title">From first conversation to launch.</h2><p class="lead">A collaborative process that keeps the work focused and the next step clear.</p></div><a class="link-arrow" href="/process/">See how we work →</a></div>
  <ol class="steps reveal">${proc.slice(0,3).map((s) => `<li class="step"><span class="n">${s.number}</span><h3>${esc(s.title)}</h3><p>${esc(s.short)}</p></li>`).join("")}</ol>
</div></section>

<section class="studio-band on-dark"><div class="container studio-band-grid"><div class="studio-art reveal"><div class="studio-art-ring"></div><span>O</span><small>ORVEXA INNOVATIONS</small></div><div class="reveal"><span class="eyebrow">A partner in progress</span><h2 class="h2">Creative thinking. Practical technology. Clear direction.</h2><p class="lead">We believe the strongest digital work starts with understanding the people and business behind it. Our approach is collaborative, thoughtful and grounded in your goals.</p><a class="link-arrow" href="/about/">More about our approach →</a></div></div></section>

<section class="section on-paper" aria-labelledby="testi-title"><div class="container"><div class="section-head reveal"><span class="eyebrow">Client feedback</span><h2 class="h2" id="testi-title">Trust is built through the work.</h2></div>${tm.anySample && site.showSampleContentNotice ? `<p class="sample-notice">Sample layout. These quotes are placeholders, not real reviews.</p>` : ""}${tm.html}</div></section>

${cta({ mark: "", title: "Have something in mind? Let's build what's next.", text: "Tell us about your business, your idea or the challenge you want to solve. We'll start with a conversation." })}
`;

  return {
    path: "/",
    current: "home",
    title: `${site.name} — ${site.slogan}`,
    description: "ORVEXA INNOVATIONS helps businesses evolve, innovate and grow through technology, digital solutions and strategic online services. Web, e-commerce, SEO, software and digital marketing.",
    body,
    jsonld: true,
  };
}
