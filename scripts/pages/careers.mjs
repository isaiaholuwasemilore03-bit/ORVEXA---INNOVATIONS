import { esc, isSet } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { pageHero, formFields, slot, arrow } from "../lib/ui.mjs";

export default function careers(ctx) {
  const { site, careers: cr, images } = ctx;
  const { f, sel, area, consent, honeypot } = formFields();
  const roles = cr.roles.length
    ? `<ul class="role-list">${cr.roles.map((r) => `<li><details><summary><h3>${esc(r.title)}</h3><span class="meta">${esc(r.type || "")} · ${esc(r.location || "")}</span></summary>
        <div class="role-body"><p>${esc(r.summary || "")}</p>
        ${r.responsibilities?.length ? `<h4>Responsibilities</h4><ul>${r.responsibilities.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${r.requirements?.length ? `<h4>Requirements</h4><ul>${r.requirements.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
        ${isSet(r.applyEmail) ? `<p style="margin-top:1.4rem"><a class="btn btn-primary" href="mailto:${esc(r.applyEmail)}?subject=${encodeURIComponent("Application: " + r.title)}">Apply by email ${arrow}</a></p>` : `<p style="margin-top:1.4rem"><a class="btn btn-primary" href="#expression-of-interest">Apply using the form ${arrow}</a></p>`}</div></details></li>`).join("")}</ul>`
    : `<div class="no-roles reveal"><h3>There are no open vacancies right now.</h3><p>We are not recruiting for a specific role at the moment, and we would rather say so honestly than list positions that do not exist. If you are a designer, developer, marketer or client-relations professional who would like to work with ORVEXA in future, please check back or send us an expression of interest below.</p><a class="btn btn-primary" href="#expression-of-interest">Express interest ${arrow}</a></div>`;

  const body = `
${pageHero({
  eyebrow: "Careers",
  title: "Help us build <span class=\"silver\">what’s next.</span>",
  lead: "ORVEXA is built around people who care about craft, clarity and results. Here is what working with us is like and how to get in touch.",
  mark: xMark(),
})}

<section class="section on-light" aria-labelledby="intro-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">Working with ORVEXA</span><h2 class="h2" id="intro-title">Good work, done with good people.</h2></div>
    <div class="reveal"><p class="lead" style="color:var(--ink)">We are a technology and digital growth company working with clients internationally. We value thoughtful people who take ownership and enjoy solving real business problems.</p>
      <p>We work remotely, so communication, reliability and self-direction matter. Roles may be full-time, part-time or project-based, and will always be described clearly when they are advertised.</p>
      <div style="margin-top:2rem">${slot(images, "careers-culture", { ratio: "16 / 9", sizes: "(min-width: 900px) 55vw, 100vw" })}</div></div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="culture-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Culture &amp; values</span><h2 class="h2" id="culture-title">How we like to work.</h2></div>
    <div class="principles reveal">${cr.values.map((v, i) => `<div class="principle"><span class="n">0${i + 1}</span><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div>`).join("")}</div>
  </div>
</section>

<section class="section on-light" id="roles" aria-labelledby="roles-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Opportunities</span><h2 class="h2" id="roles-title">Current opportunities.</h2></div>
    ${roles}
  </div>
</section>

<section class="section on-graphite" aria-labelledby="quality-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">What we value</span><h2 class="h2" id="quality-title">Skills and qualities.</h2></div>
    <ul class="quality-list reveal">${cr.qualities.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>
  </div>
</section>

<section class="section on-paper" aria-labelledby="apply-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">How to apply</span><h2 class="h2" id="apply-title">Application instructions.</h2></div>
    <ol class="values-list reveal" style="margin:0">
      ${[
        ["Choose a route", "Apply to a listed role, or send a general expression of interest using the form below."],
        ["Tell us about you", "Share your discipline, location and a link to your work, LinkedIn or portfolio."],
        ["Add context", "A few sentences on what you would like to work on and why."],
        ["We will be in touch", "If there is a match now or in future, we will contact you. We cannot reply to every submission."],
      ].map((s, i) => `<li><span class="n">0${i + 1}</span><h3 style="font-size:1.25rem">${s[0]}</h3><p>${s[1]}</p></li>`).join("")}
    </ol>
  </div>
</section>

<section class="section on-light" id="expression-of-interest" aria-labelledby="eoi-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">Expression of interest</span><h2 class="h2" id="eoi-title">Not seeing the right role?</h2><p class="lead">Tell us about yourself. We keep a note of people we would like to work with in future.</p>
      <p class="muted" style="font-size:.92rem">File uploads are not supported on this form. Please include a link to your CV, portfolio or LinkedIn profile instead.</p></div>
    <form class="form reveal" data-form data-endpoint="/api/contact" novalidate aria-labelledby="eoi-title">
      <input type="hidden" name="type" value="careers">
      ${f("name", "Full name", { required: true, autocomplete: "name" })}
      ${f("email", "Email address", { type: "email", required: true, autocomplete: "email" })}
      <div class="two">
        ${sel("area", "Area of interest", ["Design / UI-UX", "Web or software development", "SEO and digital marketing", "Client relations and growth", "Project management", "Something else"], { required: true })}
        ${f("country", "Country", { required: true, autocomplete: "country-name" })}
      </div>
      ${f("link", "Link to your work, CV or LinkedIn", { type: "url", optional: true, ph: "https://" })}
      ${area("message", "A short introduction", { required: true, min: 30 })}
      ${consent()}
      ${honeypot}
      <div class="form-status" data-status tabindex="-1"></div>
      <div><button class="btn btn-primary" type="submit"><span class="label">Send expression of interest</span><span class="spinner" aria-hidden="true"></span></button></div>
      <p class="form-privacy">We use your details only to respond to your enquiry. See our <a href="/privacy/">Privacy Policy</a>.</p>
    </form>
  </div>
</section>
`;
  return {
    path: "/careers/", current: "careers",
    title: `Careers | ${site.name}`,
    description: "Careers at ORVEXA INNOVATIONS. Learn about working with us, our values, and how to register your interest.",
    body,
  };
}
