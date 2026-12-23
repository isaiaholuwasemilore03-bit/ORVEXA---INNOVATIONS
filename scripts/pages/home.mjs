import { esc } from "../lib/util.mjs";
import { heroArt, xMark, silhouette } from "../lib/art.mjs";
import { serviceIcons, slot, projectTile, cta, arrow, socialLinks } from "../lib/ui.mjs";

export function teamPreview(ctx, { dark = true, heading = true } = {}) {
  const { team } = ctx;
  const cards = team.members.map((m) => {
    const photo = m.photo
      ? `<div class="media"><img src="/assets/images/team/${esc(m.photo)}" alt="${esc(m.photoAlt || m.name)}" loading="lazy" decoding="async"></div>`
      : `<div class="media"><div class="silhouette">${silhouette}</div><span class="ph-label">Photo to be added</span></div>`;
    const name = m.name ? esc(m.name) : "Name to be added";
    const badge = m.placeholder
      ? `<span class="badge">Role slot · not yet filled</span>`
      : `<span class="badge">${m.relationship === "collaborator" ? "Independent collaborator" : "ORVEXA team member"}</span>`;
    return `<li class="member reveal">${photo}<h3>${name}</h3><span class="role">${esc(m.role)}</span>${m.bio ? `<p class="bio">${esc(m.bio)}</p>` : ""}${badge}</li>`;
  }).join("");
  return `<ul class="team-grid">${cards}</ul>
  <p class="team-note">These are editable placeholders for the people behind ORVEXA. Names, photographs and biographies will be added only for real team members, each marked as a team member or an independent collaborator. A listed role does not mean the position is currently filled.</p>`;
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
  const featured = portfolio.projects.filter((p) => p.featured).slice(0, 4);
  const spans = [
    { span: "w-7", ratio: "" },
    { span: "w-5", ratio: "tall" },
    { span: "w-5", ratio: "" },
    { span: "w-7", ratio: "" },
  ];
  const tiles = featured.map((p, i) => projectTile(p, portfolio.projects.indexOf(p), { ...spans[i], anchor: false })).join("");
  const tm = testimonialBlock(ctx);

  const body = `
<section class="hero on-dark" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero-grid">
      <div>
        <span class="eyebrow">Digital innovation · Technology · Business growth</span>
        <h1 class="display" id="hero-title">Empowering Businesses to Evolve, Innovate and&nbsp;Grow.</h1>
        <p class="hero-sub">Building What’s Next.</p>
        <p class="lead">We help businesses move forward through innovative technology, intelligent digital solutions and strategic online growth. From digital transformation to business development, we create solutions that move ideas into meaningful progress.</p>
        <div class="btn-row">
          <a class="btn btn-primary" href="/services/">Explore Our Services ${arrow}</a>
          <a class="btn btn-ghost" href="/contact/#enquiry">Start a Project</a>
        </div>
      </div>
      <div class="hero-art">${heroArt()}</div>
    </div>
    <div class="hero-meta" aria-label="Capabilities"><span>Web</span><span>E-commerce</span><span>Search &amp; AI visibility</span><span>Software &amp; apps</span><span>Marketing</span><span>Online presence</span></div>
  </div>
</section>

<section class="section on-light" aria-labelledby="intro-title">
  <div class="container split">
    <div class="reveal">
      <span class="eyebrow">Who we are</span>
      <h2 class="h2" id="intro-title">Technology, design and strategy, joined&nbsp;up.</h2>
      <div style="margin-top:2.5rem;max-width:26rem">${slot(images, "home-intro", { ratio: "4 / 5", sizes: "(min-width: 900px) 30vw, 100vw" })}</div>
    </div>
    <div class="reveal">
      <div class="info-block"><h3>Who we are</h3><p>ORVEXA INNOVATIONS is a digital innovation, technology and business growth company. We help businesses establish their digital presence, improve how they operate, connect with customers and pursue new opportunities.</p></div>
      <div class="info-block"><h3>What we do</h3><p>Websites and e-commerce, search and AI visibility, custom software and apps, digital marketing and online presence, delivered as one joined-up offering rather than a set of disconnected services.</p></div>
      <div class="info-block"><h3>Who we aim to serve</h3><p>Ambitious businesses of many sizes and sectors: founders launching something new, established companies modernising, and teams that need a dependable digital partner.</p></div>
      <div class="info-block"><h3>How technology shapes our work</h3><p>We start with the business problem, not the tool. We use modern technology, including AI-assisted ways of working, where it genuinely improves quality, speed or insight.</p></div>
    </div>
  </div>
</section>

<section class="section on-paper" aria-labelledby="services-title" id="services-overview">
  <div class="container">
    <div class="section-head row reveal">
      <div><span class="eyebrow">What we do</span><h2 class="h2" id="services-title" style="margin:0">Six ways we help<br>businesses grow.</h2></div>
      <a class="link-arrow" href="/services/">All services →</a>
    </div>
    <div class="service-index reveal">
      ${services.map((s) => `<a class="service-row" href="/services/#${s.id}"><span class="service-num">${s.number}</span><h3 style="display:flex;align-items:center;gap:1rem">${serviceIcons[s.icon]}<span>${esc(s.title)}</span></h3><p>${esc(s.short)}</p><span class="go" aria-hidden="true">→</span></a>`).join("")}
    </div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="work-title">
  <div class="container">
    <div class="section-head row reveal">
      <div><span class="eyebrow">Selected work</span><h2 class="h2" id="work-title" style="margin:0">Work, as it is added.</h2></div>
      <a class="btn btn-ghost" href="/portfolio/">View All Projects ${arrow}</a>
    </div>
    ${site.showSampleContentNotice ? `<p class="sample-notice reveal">Portfolio placeholders. These tiles are layout previews only and do not show real client work. Genuine projects will replace them as they are supplied.</p>` : ""}
    <div class="work-grid">${tiles}</div>
  </div>
</section>

<section class="section on-light" aria-labelledby="why-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Why ORVEXA</span><h2 class="h2" id="why-title">How we think about the work.</h2><p class="lead">We would rather earn trust through how we work than through big claims. These are the principles we hold ourselves to.</p></div>
    <div class="principles reveal">
      ${[
        ["Business-focused thinking", "We begin with your goals, customers and constraints, then choose the technology that serves them."],
        ["Thoughtful digital experiences", "Clarity, usability and craft in every interface, so people can do what they came to do."],
        ["Technology-led solutions", "Modern tools and sound engineering applied where they make a real difference."],
        ["Quality-driven execution", "We test, review and refine before anything goes live. Quality is checked, not assumed."],
        ["Clear communication", "Plain language, honest timelines and a named contact throughout."],
        ["Long-term thinking", "Maintainable work and sensible foundations, so what we build keeps working as you grow."],
      ].map((p, i) => `<div class="principle"><span class="n">0${i + 1}</span><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="process-title">
  <div class="container">
    <div class="section-head row reveal"><div><span class="eyebrow">Our process</span><h2 class="h2" id="process-title" style="margin:0">From first conversation<br>to launch and beyond.</h2></div><a class="link-arrow" href="/process/">See the full process →</a></div>
    <ol class="steps reveal">
      ${[
        ["Discovery & Strategy", "Understanding your business, goals and audience."],
        ["Research & Planning", "Turning insight into a clear, realistic plan."],
        ["Design & Development", "Designing it well, then building it properly."],
        ["Testing & Refinement", "Checking and improving before anyone else sees it."],
        ["Launch & Ongoing Support", "A planned go-live and support as you grow."],
      ].map((s, i) => `<li class="step"><span class="n">0${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join("")}
    </ol>
  </div>
</section>

<section class="section on-graphite" aria-labelledby="team-title">
  <div class="container">
    <div class="section-head row reveal"><div><span class="eyebrow">The team</span><h2 class="h2" id="team-title" style="margin:0">The people behind ORVEXA.</h2></div><a class="link-arrow" href="/about/#team">About the team →</a></div>
    ${teamPreview(ctx)}
  </div>
</section>

<section class="section on-light" aria-labelledby="testi-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Client voices</span><h2 class="h2" id="testi-title">What clients say.</h2></div>
    ${tm.anySample && site.showSampleContentNotice ? `<p class="sample-notice reveal">Sample layout. The quotes below are placeholders, not real reviews. Only genuine, client-approved testimonials will be published here.</p>` : ""}
    ${tm.html}
  </div>
</section>

${cta({ mark: xMark() })}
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
