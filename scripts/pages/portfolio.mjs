import { esc, isSet } from "../lib/util.mjs";
import { xMark, projectArt } from "../lib/art.mjs";
import { pageHero, cta, projectTile, pictureTag, arrow } from "../lib/ui.mjs";

function editorialProject(p, index, { filterable = false } = {}) {
  const cover = p.cover ? `/assets/images/${p.cover}` : "";
  const target = p.url && !String(p.url).startsWith("[") ? p.url : `/portfolio/${p.slug}/`;
  const external = /^https?:\/\//i.test(target) ? ' target="_blank" rel="noopener noreferrer"' : "";
  const visual = cover
    ? `<div class="editorial-mockup"><div class="editorial-browser"><span></span><span></span><span></span><b>${esc(p.title)}</b></div><div class="editorial-screen"><img src="${esc(cover)}" alt="${esc(p.coverAlt || `${p.title} website preview`)}" loading="lazy" decoding="async"></div><div class="editorial-device"><div class="editorial-device-screen"><img src="${esc(cover)}" alt="" loading="lazy" decoding="async"></div></div></div>`
    : `<div class="editorial-mockup editorial-mockup-empty"><span>ORVEXA / PROJECT ${String(index + 1).padStart(2, "0")}</span></div>`;
  return `<article class="editorial-project reveal"${filterable ? ` data-category="${esc(p.category)}"` : ""}><a class="editorial-project-visual" href="${esc(target)}"${external} aria-label="View ${esc(p.title)} project">${visual}</a><div class="editorial-project-copy"><span class="project-number">${String(index + 1).padStart(2, "0")} / SELECTED PROJECT</span><span class="eyebrow">${esc(p.category || "Digital experience")} / WEBSITE DESIGN &amp; DEVELOPMENT</span><h3>${esc(p.title)}</h3><p>${esc(p.description || "A considered digital experience developed around the project's goals.")}</p><ul class="project-services">${(p.services || []).slice(0, 3).map((service) => `<li>${esc(service)}</li>`).join("")}</ul><a class="btn btn-primary" href="${esc(target)}"${external}>View Project ${arrow}</a></div></article>`;
}

export default function portfolio(ctx) {
  const { site, portfolio: pf } = ctx;
  const all = pf.projects;
  const featured = all.filter((p) => p.featured).slice(0, 3);
  const featuredMarkup = featured.map((p) => editorialProject(p, all.indexOf(p))).join("");
  const gallery = all.map((p, i) => editorialProject(p, i, { filterable: true })).join("");
  const cats = [...new Set([...pf.categories, ...all.map((p) => p.category)])];

  const body = `
${pageHero({
  eyebrow: "Portfolio",
  title: "Selected work, <span class=\"silver\">shown honestly.</span>",
  lead: "Website projects across technology, healthcare, professional services, property, hospitality and more.",
  mark: xMark(),
})}

<section class="section on-dark" aria-labelledby="feat-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Featured</span><h2 class="h2" id="feat-title" style="margin:0">Featured projects.</h2></div>
    <div class="editorial-projects">${featuredMarkup}</div>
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
    <div class="editorial-projects">${gallery}</div>
    <p class="filter-empty" data-filter-empty hidden>No projects in this category yet.</p>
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
