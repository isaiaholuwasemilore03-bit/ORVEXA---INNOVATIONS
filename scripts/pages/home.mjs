import { esc } from "../lib/util.mjs";
import { silhouette } from "../lib/art.mjs";
import { serviceIcons, heroIcons, slot, projectTile, cta, arrow } from "../lib/ui.mjs";

export function teamPreview(ctx, { dark = true, heading = true } = {}) {
  const cards = ctx.team.members.map((m, i) => {
    const isFounder = m.relationship === "founder" || m.role === "Founder";
    const photo = m.photo || (isFounder ? "akinpelumi-isaiah-founder.png" : "");
    const image = photo
      ? `<div class="team-photo${isFounder ? " team-photo-founder" : ""}"><img src="/assets/images/team/${esc(photo)}" alt="${esc(m.name)}${isFounder ? ", Founder of ORVEXA INNOVATIONS" : ""}" loading="lazy" decoding="async"></div>`
      : `<div class="team-photo team-photo-empty" aria-hidden="true"><span>${String(i + 1).padStart(2, "0")}</span></div>`;
    return `<li class="member team-card reveal">${image}<span class="team-index">ORVEXA / ${String(i + 1).padStart(2, "0")}</span><h3>${esc(m.name || m.role)}</h3><span class="role">${esc(isFounder ? "Founder" : (m.role || "Team Member"))}</span></li>`;
  }).join("");
  return `<ul class="team-grid team-grid-five">${cards}</ul>`;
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
  const featured = portfolio.projects.filter((p) => p.featured);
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

<section class="section on-dark editorial-work" aria-labelledby="work-title"><div class="container">
  <div class="section-head reveal"><span class="eyebrow">Selected work</span><h2 class="h2" id="work-title">A closer look at <span class="gold-text">what we create.</span></h2><p class="lead">Website design, development and digital experiences shaped around distinct business goals.</p></div>
  <div class="editorial-projects">${featured.map((p, i) => {
    const cover = p.cover ? `/assets/images/${esc(p.cover)}` : "";
    const target = p.url && !String(p.url).startsWith("[") ? esc(p.url) : "/portfolio/";
    const external = target.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
    const visual = cover ? `<div class="editorial-mockup"><div class="editorial-browser"><span></span><span></span><span></span><b>${esc(p.title)}</b></div><div class="editorial-screen"><img src="${cover}" alt="${esc(p.coverAlt || `${p.title} website preview`)}" loading="lazy" decoding="async"></div><div class="editorial-device"><div class="editorial-device-screen"><img src="${cover}" alt="" loading="lazy" decoding="async"></div></div></div>` : `<div class="editorial-mockup editorial-mockup-empty"><span>ORVEXA / PROJECT ${String(i + 1).padStart(2, "0")}</span></div>`;
    return `<article class="editorial-project reveal"><a class="editorial-project-visual" href="${target}"${external} aria-label="View ${esc(p.title)} project">${visual}</a><div class="editorial-project-copy"><span class="project-number">${String(i + 1).padStart(2, "0")} / SELECTED PROJECT</span><span class="eyebrow">${esc(p.category || "Digital experience")} / WEBSITE DESIGN & DEVELOPMENT</span><h3>${esc(p.title)}</h3><p>${esc(p.description || "A considered digital experience developed around the project's goals.")}</p><ul class="project-services">${(p.services || []).slice(0, 3).map((service) => `<li>${esc(service)}</li>`).join("")}</ul><a class="btn btn-primary" href="${target}"${external}>View Project ${arrow}</a></div></article>`;
  }).join("")}</div>
  <a class="link-arrow" href="/portfolio/">Explore all selected work →</a>
</div></section>

<section class="section on-light" aria-labelledby="team-home-title"><div class="container"><div class="section-head row reveal"><div><span class="eyebrow">The people behind ORVEXA</span><h2 class="h2" id="team-home-title">A focused team. A shared standard.</h2><p class="lead">Meet the leadership and specialist roles behind our work.</p></div><a class="link-arrow" href="/about/#team">Meet the team →</a></div>${teamPreview(ctx)}</div></section>

<section class="section on-light" aria-labelledby="process-title"><div class="container">
  <div class="section-head row reveal"><div><span class="eyebrow">A clear way forward</span><h2 class="h2" id="process-title">From first conversation to launch.</h2><p class="lead">A collaborative process that keeps the work focused and the next step clear.</p></div><a class="link-arrow" href="/process/">See how we work →</a></div>
  <ol class="steps reveal">${proc.slice(0,3).map((s) => `<li class="step"><span class="n">${s.number}</span><h3>${esc(s.title)}</h3><p>${esc(s.short)}</p></li>`).join("")}</ol>
</div></section>

<section class="section on-paper" aria-labelledby="why-title"><div class="container"><div class="section-head reveal"><span class="eyebrow">Why ORVEXA</span><h2 class="h2" id="why-title">Thoughtful work. <span class="gold-text">Built around your goals.</span></h2><p class="lead">A practical, collaborative approach that connects design decisions to the needs of your business.</p></div><div class="principles-grid"><article class="principle reveal"><span class="n">01 / CLARITY</span><h3>Purpose before decoration</h3><p>We start by understanding the problem, audience and outcome the work needs to support.</p></article><article class="principle reveal"><span class="n">02 / CRAFT</span><h3>Care in every detail</h3><p>We bring considered design and dependable implementation together across the experience.</p></article><article class="principle reveal"><span class="n">03 / PARTNERSHIP</span><h3>Built collaboratively</h3><p>Clear communication and shared decisions help keep each project moving in the right direction.</p></article></div></div></section>

<section class="section on-dark global-home" aria-labelledby="global-home-title"><div class="container split middle"><div class="reveal"><span class="eyebrow">Global reach</span><h2 class="h2" id="global-home-title">Digital solutions without borders.</h2><p class="lead">We work remotely with businesses and teams across markets, bringing thoughtful digital services to each project.</p><a class="link-arrow" href="/global-reach/">Explore our global reach →</a></div><div class="global-mark reveal" aria-hidden="true"><span>ORVEXA</span><b>01—∞</b><small>CONNECTED BY IDEAS</small></div></div></section>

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
