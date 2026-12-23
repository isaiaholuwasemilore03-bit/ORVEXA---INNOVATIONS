import { esc, isSet } from "../lib/util.mjs";
import { xMark, projectArt } from "../lib/art.mjs";
import { pageHero, cta, projectTile, pictureTag, arrow } from "../lib/ui.mjs";

const PATTERN = [
  { span: "w-7", ratio: "" }, { span: "w-5", ratio: "tall" },
  { span: "w-4", ratio: "" }, { span: "w-4", ratio: "" }, { span: "w-4", ratio: "" },
  { span: "w-5", ratio: "" }, { span: "w-7", ratio: "" },
  { span: "w-6", ratio: "" }, { span: "w-6", ratio: "" },
  { span: "w-12", ratio: "wide" },
];

export default function portfolio(ctx) {
  const { site, portfolio: pf } = ctx;
  const all = pf.projects;
  const featured = all.filter((p) => p.featured).slice(0, 3);
  const fSpans = [{ span: "w-8", ratio: "wide" }, { span: "w-4", ratio: "tall" }, { span: "w-12", ratio: "wide" }];
  const fTiles = featured.map((p, i) => projectTile(p, all.indexOf(p), { ...fSpans[i], anchor: false })).join("");
  const gallery = all.map((p, i) => projectTile(p, i, PATTERN[i % PATTERN.length])).join("");
  const cats = [...new Set([...pf.categories, ...all.map((p) => p.category)])];

  const body = `
${pageHero({
  eyebrow: "Portfolio",
  title: "Selected work, <span class=\"silver\">shown honestly.</span>",
  lead: "A growing collection of projects. Every entry here will be a real project with its own link or case study.",
  mark: xMark(),
})}

<section class="section on-light" aria-labelledby="intro-title">
  <div class="container split even">
    <div class="reveal"><span class="eyebrow">Introduction</span><h2 class="h2" id="intro-title">Ten project slots, ready for real work.</h2></div>
    <div class="reveal">
      <p class="lead">This gallery is structured for ten professional projects, with room to add more. Each project can link to its live website or to a dedicated case study.</p>
      ${site.showSampleContentNotice ? `<p class="sample-notice">The ten entries below are placeholders. They are not real clients or completed commercial projects. Titles, links, images and details will be added as genuine projects are supplied.</p>` : ""}
    </div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="feat-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Featured</span><h2 class="h2" id="feat-title" style="margin:0">Featured projects.</h2></div>
    <div class="work-grid">${fTiles}</div>
  </div>
</section>

<section class="section on-light" aria-labelledby="gallery-title" id="gallery">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">All projects</span><h2 class="h2" id="gallery-title">The complete gallery.</h2></div>
    <div class="filter-bar" data-filter-bar data-js="off" role="group" aria-label="Filter projects by category">
      <button type="button" class="chip" data-filter="all" aria-pressed="true">All</button>
      ${cats.map((c) => `<button type="button" class="chip" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}
    </div>
    <p class="sr-only" role="status" aria-live="polite" data-filter-live></p>
    <div class="work-grid">${gallery}</div>
    <p class="filter-empty" data-filter-empty hidden>No projects in this category yet.</p>
  </div>
</section>

<section class="section on-paper" aria-labelledby="how-title">
  <div class="container split even">
    <div class="reveal"><span class="eyebrow">Case studies &amp; links</span><h2 class="h2" id="how-title">What happens when you select a project.</h2></div>
    <div class="reveal"><p>Each project can open its live website in a new tab, or a dedicated case-study page on this site, depending on what has been supplied for it.</p>
      <p class="muted">Projects without supplied details are shown as placeholders and are not clickable, so no visitor is sent to a dead end.</p></div>
  </div>
</section>

${cta({ mark: xMark(), title: "Want to be our next project?", text: "Tell us what you are planning. We would like to hear about it." })}
`;
  return {
    path: "/portfolio/", current: "portfolio",
    title: `Portfolio | ${site.name}`,
    description: "The ORVEXA INNOVATIONS portfolio: a gallery of web, e-commerce, software and digital growth projects.",
    body,
  };
}

/** One page per project that has caseStudy: true and is not a placeholder. */
export function caseStudyPages(ctx) {
  const { site, portfolio: pf } = ctx;
  return pf.projects.filter((p) => p.caseStudy && !p.placeholder).map((p) => {
    const cover = p.cover ? `<div class="media" style="aspect-ratio:16/9">${pictureTag(p.cover, p.coverAlt || p.title, { sizes: "100vw", eager: true })}</div>` : `<div class="media" style="aspect-ratio:16/9">${projectArt(pf.projects.indexOf(p))}</div>`;
    const row = (label, val) => (val && (!Array.isArray(val) || val.length) ? `<div class="info-block"><h3>${label}</h3><p>${esc(Array.isArray(val) ? val.join(", ") : val)}</p></div>` : "");
    const body = `
${pageHero({ eyebrow: p.category, crumb: `<a href="/portfolio/">Portfolio</a> / ${esc(p.title)}`.replace(/<[^>]+>/g, ""), title: esc(p.title), lead: p.description, mark: xMark() })}
<section class="section on-light"><div class="container">
  ${cover}
  <div class="split" style="margin-top:3rem">
    <div>${row("Category", p.category)}${row("Services provided", p.services)}${row("Technologies used", p.technologies)}${row("Completed", p.completed)}</div>
    <div>
      <p class="lead" style="color:var(--ink)">${esc(p.description)}</p>
      <div class="btn-row" style="margin-top:2rem">
        ${isSet(p.url) ? `<a class="btn btn-primary" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">Visit live project ${arrow}</a>` : ""}
        <a class="btn btn-ghost" href="/portfolio/">All projects</a>
      </div>
    </div>
  </div>
</div></section>
${cta({ mark: xMark() })}`;
    return { path: `/portfolio/${p.slug}/`, current: "portfolio", title: `${p.title} | Portfolio | ${site.name}`, description: p.description, body };
  });
}
