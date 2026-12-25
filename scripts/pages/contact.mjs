import { esc, isSet } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { pageHero, formFields, faq, socialLinks, contactLine, slot } from "../lib/ui.mjs";

const COUNTRIES_NOTE = "Country";
export default function contact(ctx) {
  const { site, faqs, services, images } = ctx;
  const { f, sel, area, consent, honeypot } = formFields();
  const c = site.contact;
  const svcOptions = [...services.map((s) => s.title), "Not sure yet"];
  const body = `
${pageHero({
  eyebrow: "Contact",
  title: "Let’s talk about <span class=\"silver\">your project.</span>",
  lead: "Tell us what you are building, improving or exploring. Share as much or as little as you like. We will help work out the next step.",
  mark: xMark(),
})}

<section class="section on-light" id="enquiry" aria-labelledby="enq-title">
  <div class="container contact-layout">
    <div class="reveal">
      <span class="eyebrow">Project enquiry</span>
      <h2 class="h2" id="enq-title">Start a project.</h2>
      <p class="lead" style="margin-bottom:2.2rem">A few details are enough to begin. Fields marked optional can be left blank.</p>
      <form class="form" id="project-form" data-form data-endpoint="/api/contact" novalidate aria-labelledby="enq-title">
        <input type="hidden" name="type" value="project">
        <div class="two">${f("name", "Full name", { required: true, autocomplete: "name" })}${f("company", "Business or company name", { optional: true, autocomplete: "organization" })}</div>
        <div class="two">${f("email", "Email address", { type: "email", required: true, autocomplete: "email" })}${f("phone", "Phone number", { type: "tel", optional: true, autocomplete: "tel" })}</div>
        <div class="two">${f("country", "Country", { required: true, autocomplete: "country-name" })}${sel("service", "Service required", svcOptions, { required: true })}</div>
        ${sel("budget", "Estimated project budget", ["Under $1,000", "$1,000 – $3,000", "$3,000 – $10,000", "$10,000 – $25,000", "$25,000+", "Not sure yet"], { optional: true, placeholder: "Prefer not to say" })}
        ${area("message", "Project description", { required: true, min: 30 })}
        <div class="field"><fieldset data-required-radio aria-describedby="contact-method-err"><legend>Preferred contact method</legend>
          <div class="radio-row">${["Email", "Phone call", "WhatsApp", "Video call"].map((m, i) => `<label><input type="radio" name="contactMethod" value="${m}"${i === 0 ? " required" : ""}> ${m}</label>`).join("")}</div>
          <p class="error" id="contact-method-err"></p></fieldset></div>
        ${consent()}
        ${honeypot}
        <div class="form-status" data-status tabindex="-1"></div>
        <div><button class="btn btn-primary" type="submit"><span class="label">Send enquiry</span><span class="spinner" aria-hidden="true"></span></button></div>
        <p class="form-privacy">We use these details only to respond to your enquiry. See our <a href="/privacy/">Privacy Policy</a>.</p>
      </form>
    </div>

    <aside class="reveal" aria-labelledby="info-title">
      <span class="eyebrow">Business contact</span>
      <h2 class="h3" id="info-title" style="margin-bottom:1.6rem">How we work with you.</h2>
      ${isSet(c.email) ? `<div class="info-block"><h3>Email</h3><p>${contactLine("email", c.email, "email", site)}</p></div>` : ""}
      ${isSet(c.phone) ? `<div class="info-block"><h3>Phone</h3><p>${contactLine("phone", c.phone, "tel", site)}</p></div>` : ""}
      ${isSet(c.whatsapp) ? `<div class="info-block"><h3>WhatsApp</h3><p>${contactLine("wa", c.whatsapp, "wa", site)}</p></div>` : ""}
      ${isSet(c.hours) ? `<div class="info-block"><h3>Hours</h3><p>${esc(c.hours)}</p></div>` : ""}
      <div class="info-block"><h3>Location &amp; remote working</h3><p>${esc(c.workingModel)}${isSet(c.address) ? `<br>${esc(c.address)}` : ""}</p></div>
      ${Object.values(site.social).some(isSet) ? `<div class="info-block"><h3>Follow ORVEXA</h3>${socialLinks(site)}</div>` : ""}
      <div style="margin-top:2rem">${slot(images, "contact-side", { ratio: "4 / 3", sizes: "(min-width: 980px) 30vw, 100vw" })}</div>
    </aside>
  </div>
</section>

<section class="section on-paper" aria-labelledby="faq-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">FAQ</span><h2 class="h2" id="faq-title">Before you get in touch.</h2></div>
    <div class="reveal">${faq(faqs.contact)}</div>
  </div>
</section>
`;
  return {
    path: "/contact/", current: "contact",
    title: `Contact | ${site.name}`,
    description: "Contact ORVEXA INNOVATIONS to discuss your web, e-commerce, software, SEO or digital marketing project.",
    body,
  };
}
