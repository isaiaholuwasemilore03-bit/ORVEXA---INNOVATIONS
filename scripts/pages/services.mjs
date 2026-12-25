import { esc } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { serviceIcons, pageHero, cta, faq, slot, arrow } from "../lib/ui.mjs";

export default function services(ctx) {
  const { site, services: list, faqs, images } = ctx;
  const blocks = list.map((s) => `
  <article class="service-block reveal" id="${s.id}" aria-labelledby="${s.id}-h">
    <img class="service-pic" src="/assets/images/art/${s.id}.webp" alt="" width="1200" height="900" loading="lazy" decoding="async">
    <div>
      <div class="num">${serviceIcons[s.icon]}<span>SERVICE ${s.number}</span></div>
      <h2 class="h2" id="${s.id}-h">${esc(s.title)}</h2>
      <p class="lead" style="color:var(--ink)">${esc(s.intro)}</p>
      <p>${esc(s.importance)}</p>
      ${s.note ? `<div class="note-box"><strong>Please note</strong>${esc(s.note)}</div>` : ""}
      <div class="btn-row" style="margin-top:1.8rem"><a class="btn btn-ghost" href="/contact/?service=${encodeURIComponent(s.title)}#enquiry">Enquire about this ${arrow}</a></div>
    </div>
    <div><h3 style="font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--grey);font-weight:500;margin-bottom:1rem">What’s included</h3>
      <ul class="offer-list">${s.offerings.map((o) => `<li>${esc(o)}</li>`).join("")}</ul></div>
  </article>`).join("");

  const body = `
${pageHero({
  eyebrow: "Services",
  title: "Six services. <span class=\"silver\">One joined-up partner.</span>",
  lead: "From your first website to custom software and ongoing growth, here is what ORVEXA delivers and what you can expect from each service.",
  mark: xMark(),
})}

<section class="section on-light">
  <div class="container service-layout">
    <nav class="service-nav" aria-label="Services on this page">${list.map((s) => `<a href="#${s.id}"><span>${s.number}</span>${esc(s.title)}</a>`).join("")}</nav>
    <div>${blocks}</div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="platforms-title" id="platforms">
  <div class="container">
    <div class="split even" style="margin-bottom:3rem">
      <div class="reveal"><span class="eyebrow">Platforms &amp; technologies</span><h2 class="h2" id="platforms-title">Platforms We Work With.</h2></div>
      <div class="reveal"><p class="lead">These platforms are tools we use to deliver suitable projects, not the limit of what ORVEXA can do. Where a platform is not the right fit, we recommend a different one or build something custom.</p></div>
    </div>
    <ul class="platforms reveal" aria-label="Platforms">
      ${["Wix", "Shopify", "WordPress", "HubSpot", "Squarespace"].map((p) => `<li class="platform"><span>${p}</span></li>`).join("")}
    </ul>
    <p class="team-note">Platform names are trademarks of their respective owners and are shown as text. ORVEXA is not affiliated with or endorsed by these companies unless stated otherwise.</p>
  </div>
</section>

<section class="section on-paper" aria-labelledby="approach-title">
  <div class="container">
    <div class="split">
      <div class="reveal"><span class="eyebrow">Our working approach</span><h2 class="h2" id="approach-title">How a service becomes a result.</h2>
        <div style="margin-top:2rem;max-width:28rem">${slot(images, "services-approach", { ratio: "4 / 3", sizes: "(min-width: 900px) 30vw, 100vw" })}</div></div>
      <div class="reveal">
        <ul class="values-list" style="margin-top:0">
          ${[
            ["Understand", "We begin with your goals, audience and constraints, and write them down."],
            ["Recommend", "You get a clear proposal, with the options and trade-offs explained."],
            ["Deliver", "We design, build and test with review points so there are no surprises."],
            ["Support", "After launch we help you maintain, measure and improve."],
          ].map((v, i) => `<li><span class="n">0${i + 1}</span><h3>${v[0]}</h3><p>${v[1]}</p></li>`).join("")}
        </ul>
        <a class="link-arrow" href="/process/" style="margin-top:2rem">Read our full process →</a>
      </div>
    </div>
  </div>
</section>

<section class="section on-light" aria-labelledby="faq-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">FAQ</span><h2 class="h2" id="faq-title">Common questions.</h2></div>
    <div class="reveal">${faq(faqs.services)}</div>
  </div>
</section>

${cta({ mark: xMark(), title: "Ready to start a project?", text: "Tell us about your business and what you are trying to achieve. We will take it from there." })}
`;
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.services.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return {
    path: "/services/", current: "services",
    title: `Services | ${site.name}`,
    description: "Web design and development, e-commerce, SEO and AI search optimisation, app and software development, digital marketing, and business visibility services from ORVEXA INNOVATIONS.",
    body, extraLd: [faqLd],
  };
}
