import { esc, isSet } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { pageHero } from "../lib/ui.mjs";

const banner = `<div class="draft-banner"><strong>Draft template.</strong> This text is a starting point written for review. It has not been checked by a lawyer and must be reviewed and adapted to ORVEXA's legal entity, jurisdiction and actual data practices before the website goes live.</div>`;

export function privacy(ctx) {
  const { site } = ctx; const email = isSet(site.contact.email) ? esc(site.contact.email) : "[BUSINESS_EMAIL_TO_BE_ADDED]";
  const body = `${pageHero({ eyebrow: "Legal", crumb: "Privacy Policy", title: "Privacy Policy", mark: xMark() })}
<section class="section on-light"><div class="container prose">${banner}
<p>Last updated: [DATE_TO_BE_ADDED]</p>
<h2>Who we are</h2><p>This website is operated by ${isSet(site.legalName) ? esc(site.legalName) : "[OFFICIAL_BUSINESS_NAME_TO_BE_CONFIRMED]"} (trading as ${esc(site.name)}). Contact: ${email}.</p>
<h2>Information we collect</h2><ul><li>Details you submit through the project enquiry and careers forms: name, email address, company, phone number, country, service of interest, budget range, message and preferred contact method.</li><li>Basic technical information that web servers and hosting providers process to deliver the site, such as IP address and browser type.</li></ul>
<h2>How we use it</h2><ul><li>To respond to your enquiry or expression of interest.</li><li>To prepare proposals and communicate about projects you ask us about.</li><li>To keep the website secure and working.</li></ul>
<h2>Sharing</h2><p>We do not sell your personal information. Enquiries are delivered by email through a service provider that processes them on our behalf. [PROVIDER_NAMES_TO_BE_CONFIRMED]</p>
<h2>Analytics and cookies</h2><p>This site does not set analytics or advertising cookies unless and until they are added and this policy is updated. [UPDATE_IF_ANALYTICS_ADDED]</p>
<h2>Retention</h2><p>We keep enquiry details only as long as needed to respond and for reasonable business records. [RETENTION_PERIOD_TO_BE_CONFIRMED]</p>
<h2>Your rights</h2><p>Depending on where you live, you may have rights to access, correct or delete your information. Contact us at ${email} to make a request.</p>
<h2>Changes</h2><p>We may update this policy and will change the date above when we do.</p>
</div></section>`;
  return { path: "/privacy/", current: "", title: `Privacy Policy | ${site.name}`, description: "Privacy Policy for ORVEXA INNOVATIONS.", body };
}

export function terms(ctx) {
  const { site } = ctx;
  const body = `${pageHero({ eyebrow: "Legal", crumb: "Terms and Conditions", title: "Terms and Conditions", mark: xMark() })}
<section class="section on-light"><div class="container prose">${banner}
<p>Last updated: [DATE_TO_BE_ADDED]</p>
<h2>About these terms</h2><p>These terms govern your use of this website. Services provided by ORVEXA INNOVATIONS are governed by a separate written proposal or agreement for each project.</p>
<h2>Use of the website</h2><p>You may use this website for lawful purposes. You must not attempt to disrupt it, gain unauthorised access, or submit unlawful or misleading content through its forms.</p>
<h2>Information on this website</h2><p>We aim to keep information accurate, but it is provided for general information and does not constitute a contract or offer. Descriptions of services are not guarantees of outcomes. In particular, we do not guarantee search rankings, AI search placement, or advertising results.</p>
<h2>Advertising spend</h2><p>Where ORVEXA manages advertising, advertising spend is paid to the advertising platform and is separate from ORVEXA's management fees.</p>
<h2>Third-party links and trademarks</h2><p>Third-party names, platforms and logos are the property of their owners. Links to external sites are provided for convenience and we are not responsible for their content.</p>
<h2>Intellectual property</h2><p>Unless stated otherwise, the content and design of this website belong to ${isSet(site.legalName) ? esc(site.legalName) : "[OFFICIAL_BUSINESS_NAME_TO_BE_CONFIRMED]"} or its licensors.</p>
<h2>Limitation of liability</h2><p>[TO_BE_COMPLETED_WITH_LEGAL_ADVICE]</p>
<h2>Governing law</h2><p>[GOVERNING_LAW_TO_BE_CONFIRMED]</p>
</div></section>`;
  return { path: "/terms/", current: "", title: `Terms and Conditions | ${site.name}`, description: "Terms and Conditions for ORVEXA INNOVATIONS.", body };
}

export function notFound(ctx) {
  const { site } = ctx;
  const body = `<section class="section on-dark nf"><div class="container"><span class="eyebrow">Error 404</span><h1 class="display">This page has moved on.</h1><p class="lead">The page you are looking for does not exist or has been moved.</p><div class="btn-row" style="margin-top:2rem"><a class="btn btn-primary" href="/">Back to home <span class="arrow"></span></a><a class="btn btn-ghost" href="/contact/">Contact us</a></div></div></section>`;
  return { path: "/404.html", file: "404.html", current: "", title: `Page not found | ${site.name}`, description: "Page not found.", body, noindex: true };
}
