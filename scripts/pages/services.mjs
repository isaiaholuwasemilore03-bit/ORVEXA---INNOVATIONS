import { esc } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { serviceIcons, pageHero, cta, faq, slot, arrow } from "../lib/ui.mjs";

export default function services(ctx) {
  const { site, services: list, faqs, images } = ctx;
  const detail = {
    "web-design": {
      problem: "An outdated, confusing or slow website can make it difficult for visitors to understand your offer or trust your business.",
      benefit: "A credible, responsive website that explains your value clearly and makes it easier for customers to take the next step.",
      delivery: ["Discover goals and audience", "Plan structure and visual direction", "Design, build and populate", "Test, launch and support"],
    },
    ecommerce: {
      problem: "Scattered product information, a difficult checkout or a store that is hard to manage can interrupt the buying journey.",
      benefit: "A well-organised online shop that helps customers browse confidently and gives your team a practical way to manage products and orders.",
      delivery: ["Review products and requirements", "Choose the right store platform", "Configure catalogue and checkout", "Test orders, train and launch"],
    },
    seo: {
      problem: "Weak site structure, unclear content and technical issues can make it harder for search engines and answer tools to understand your business.",
      benefit: "A stronger technical and content foundation that improves discoverability over time, without promises of guaranteed rankings.",
      delivery: ["Audit current visibility", "Prioritise technical and content fixes", "Implement and optimise", "Monitor, report and refine"],
    },
    software: {
      problem: "Manual processes and generic tools may not support the way your team or customers need to work.",
      benefit: "A purpose-built digital tool designed around real workflows, with maintainability and usability considered from the start.",
      delivery: ["Map users and workflows", "Define scope and solution", "Prototype, develop and test", "Deploy, document and maintain"],
    },
    marketing: {
      problem: "Inconsistent messaging or unstructured campaigns can make it difficult to reach the right audience and understand what is working.",
      benefit: "A more consistent digital presence, clearer campaign objectives and reporting that helps guide better decisions.",
      delivery: ["Set goals and audience", "Plan content and campaigns", "Launch and manage activity", "Measure, report and optimise"],
    },
    visibility: {
      problem: "Incomplete or inconsistent business details across online platforms can confuse potential customers and reduce confidence.",
      benefit: "Clearer, more consistent business information that makes it easier for customers to find and contact you.",
      delivery: ["Review existing listings", "Confirm business details and eligibility", "Update profiles and key information", "Check consistency and maintain"],
    },
  };
  // Real photographs from Unsplash, each listed as free under the Unsplash License.
  // These photos show objects/screens only; no people, faces or hands are intended.
  const servicePhotos = {
    ecommerce: "https://images.unsplash.com/photo-1769355104335-acef3aa4c9b6?auto=format&fit=crop&w=1600&q=85", // packaging boxes / warehouse
    seo: "https://images.unsplash.com/photo-1516383274235-5f42d6c6426d?auto=format&fit=crop&w=1600&q=85", // website analytics graph
    software: "https://images.unsplash.com/photo-1675495277087-10598bf7bcd1?auto=format&fit=crop&w=1600&q=85", // laptop displaying code
    marketing: "https://images.unsplash.com/photo-1686061594183-8c864f508b00?auto=format&fit=crop&w=1600&q=85", // digital marketing analytics screen
    visibility: "https://images.unsplash.com/photo-1661226829497-54e210957b46?auto=format&fit=crop&w=1600&q=85", // computer/online visibility workspace
  };
  const blocks = list.map((s) => {
    const d = detail[s.id];
    const cards = [
      ["What It Includes", s.offerings.map((o) => `<li>${esc(o)}</li>`).join("")],
      ["Problem It Addresses", `<p>${esc(d.problem)}</p>`],
      ["Benefits to You", `<p>${esc(d.benefit)}</p>`],
      ["How We Deliver", `<ol>${d.delivery.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>`],
    ];
    return `
  <article class="service-block reveal" id="${s.id}" aria-labelledby="${s.id}-h">
    <div class="service-feature">
      <img class="service-pic" src="${s.id === "web-design" ? "/assets/images/art/web-design.webp" : servicePhotos[s.id]}" alt="${esc(s.title)} service photograph" width="1200" height="900" loading="lazy" decoding="async">
      <div class="service-feature-copy"><div class="num">${serviceIcons[s.icon]}<span>SERVICE ${s.number}</span></div><h2 class="h2" id="${s.id}-h">${esc(s.title)}</h2><p class="lead" style="color:var(--ink)">${esc(s.intro)}</p><p>${esc(s.importance)}</p>${s.note ? `<div class="note-box"><strong>Please note</strong>${esc(s.note)}</div>` : ""}<div class="btn-row" style="margin-top:1.5rem"><a class="btn btn-ghost" href="/contact/?service=${encodeURIComponent(s.title)}#enquiry">Enquire about this ${arrow}</a></div></div>
    </div>
    <div class="service-detail-grid">${cards.map(([heading, content]) => `<section class="service-detail-card"><h3>${heading}</h3>${heading === "What It Includes" ? `<ul class="offer-list">${content}</ul>` : content}</section>`).join("")}</div>
  </article>`;
  }).join("");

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
      ${["Wix", "Shopify", "WordPress", "HubSpot", "Squarespace", "GoDaddy", "Square Online"].map((p) => `<li class="platform"><span>${p}</span></li>`).join("")}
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
