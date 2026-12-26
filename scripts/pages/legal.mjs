import { esc, isSet } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { pageHero } from "../lib/ui.mjs";

const banner = `<div class="draft-banner"><strong>Draft template.</strong> This text is a starting point written for review. It has not been checked by a lawyer and must be reviewed and adapted to ORVEXA's legal entity, jurisdiction and actual data practices before the website goes live.</div>`;

export function privacy(ctx) {
  const { site } = ctx;
  const body = `${pageHero({ eyebrow: "Legal", crumb: "Privacy Policy", title: "Privacy Policy", mark: xMark() })}
<section class="section on-light"><div class="container prose">
<p><strong>Last updated: 26 December 2026</strong></p>
<h2>Who we are</h2>
<p>This website is operated under the name ${esc(site.name)}.</p>
<h2>Information we collect</h2>
<ul>
<li>Details you submit through the project enquiry and careers forms, including your name, email address, company, phone number, country, service of interest, budget range, message and preferred contact method.</li>
<li>Basic technical information processed by website hosting and security services to deliver and protect the website, such as IP address and browser type.</li>
</ul>
<h2>How we use your information</h2>
<ul>
<li>To respond to your enquiry or expression of interest.</li>
<li>To prepare proposals and communicate about projects you ask us about.</li>
<li>To review careers enquiries and applications.</li>
<li>To keep the website secure and working.</li>
</ul>
<h2>Sharing your information</h2>
<p>We do not sell your personal information. Information submitted through website forms may be processed by service providers that help us operate the website and deliver enquiries. These include Cloudflare for website hosting, delivery and security, and Resend for email delivery.</p>
<h2>Data retention</h2>
<p>We keep enquiry and application details only for as long as reasonably necessary to respond, manage related communications and maintain reasonable business records. Information that is no longer needed will be deleted or securely disposed of where appropriate.</p>
<h2>Your privacy rights</h2>
<p>Depending on where you live and which privacy laws apply, you may have rights to request access to, correction of or deletion of your personal information. You may also have other rights under applicable data protection laws. You can contact us through the contact form on this website to make a privacy-related request.</p>
<h2>Changes to this policy</h2>
<p>We may update this Privacy Policy when our website, services or information-handling practices change. We will update the date at the top of this page when changes are made.</p>
</div></section>`;
  return { path: "/privacy/", current: "", title: `Privacy Policy | ${site.name}`, description: "Privacy Policy for ORVEXA INNOVATIONS.", body };
}

export function terms(ctx) {
  const { site } = ctx;
  const body = `${pageHero({ eyebrow: "Legal", crumb: "Terms and Conditions", title: "Terms and Conditions", mark: xMark() })}
<section class="section on-light"><div class="container prose">
<p><strong>Last updated: 26 December 2026</strong></p>
<h2>About these terms</h2><p>These Terms &amp; Conditions govern your access to and use of the ORVEXA INNOVATIONS website. Any services provided to a client are subject to a separate written proposal, quotation or project agreement. If a project agreement conflicts with these website terms, the project agreement will apply to that project.</p>
<h2>Use of the website</h2><p>You may use this website only for lawful purposes. You must not attempt to disrupt the website, gain unauthorised access to it or its systems, introduce malicious code, or submit unlawful, fraudulent or misleading content through its forms. You must not misuse or reproduce website content except where permitted by law or with our written permission.</p>
<h2>Information on this website</h2><p>We make reasonable efforts to keep website information accurate and up to date. The information is provided for general information and does not, by itself, form a contractual offer or guarantee. Service descriptions are indicative; project scope, deliverables, fees and timelines are agreed separately in writing. We do not guarantee particular search rankings, AI search placement, advertising performance, traffic, leads, sales or business results. Outcomes may depend on factors outside our control.</p>
<h2>Advertising spend</h2><p>Where ORVEXA INNOVATIONS manages advertising campaigns, the advertising budget or platform charges are separate from ORVEXA's management fees. Unless agreed otherwise in writing, clients are responsible for paying advertising spend directly to the relevant advertising platform. Campaigns are also subject to the platform's policies, approval processes and systems.</p>
<h2>Third-party links and trademarks</h2><p>This website may refer to or link to third-party websites, platforms, names or services for convenience. We do not control external websites and are not responsible for their content, availability, security or privacy practices. Third-party names, logos and trademarks belong to their respective owners. Their appearance does not imply endorsement or partnership unless expressly stated.</p>
<h2>Intellectual property</h2><p>Unless otherwise stated, the original text, graphics, branding, visual design and other content presented on this website are associated with ORVEXA INNOVATIONS or used with permission from their respective owners. You may not copy, reproduce, distribute, modify or commercially use website content without prior permission, except where applicable law allows. Ownership and permitted use of materials created for a client will be set out in the relevant project agreement.</p>
<h2>Limitation of liability</h2><p>Nothing in these terms excludes or limits any liability or legal right that cannot lawfully be excluded or limited. To the extent permitted by applicable law, ORVEXA INNOVATIONS is not responsible for indirect or consequential loss, loss arising from temporary website unavailability, third-party websites or services, or decisions made solely on the basis of general information published on this website. Any liability relating to paid project services will be addressed in the applicable written project agreement and remains subject to mandatory law.</p>
<h2>Privacy</h2><p>Personal information submitted through this website is handled as described in our Privacy Policy. Please read that policy for details about the information collected and how it is used.</p>
<h2>Changes to these terms</h2><p>We may update these terms when the website or our services change. The latest version will be published on this page with an updated date. Changes do not override the terms of a separate project agreement unless that agreement allows it.</p>
<h2>Contact</h2><p>For questions about these website terms, please contact ORVEXA INNOVATIONS using the contact form on this website.</p>
</div></section>`;
  return { path: "/terms/", current: "", title: `Terms and Conditions | ${site.name}`, description: "Terms and Conditions for ORVEXA INNOVATIONS.", body };
}

export function notFound(ctx) {
  const { site } = ctx;
  const body = `<section class="section on-dark nf"><div class="container"><span class="eyebrow">Error 404</span><h1 class="display">This page has moved on.</h1><p class="lead">The page you are looking for does not exist or has been moved.</p><div class="btn-row" style="margin-top:2rem"><a class="btn btn-primary" href="/">Back to home <span class="arrow"></span></a><a class="btn btn-ghost" href="/contact/">Contact us</a></div></div></section>`;
  return { path: "/404.html", file: "404.html", current: "", title: `Page not found | ${site.name}`, description: "Page not found.", body, noindex: true };
}
