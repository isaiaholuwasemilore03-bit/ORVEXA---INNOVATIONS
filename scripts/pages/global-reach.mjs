import { xMark } from "../lib/art.mjs";
import { pageHero, cta } from "../lib/ui.mjs";

export default function globalReach(ctx) {
  const { site } = ctx;
  const body = `
${pageHero({
  eyebrow: "Global reach",
  title: "Built for business, <span class=\"silver\">wherever opportunity leads.</span>",
  lead: "ORVEXA works remotely with clients and collaborators across borders, bringing thoughtful design, technology and digital services to projects wherever they are based.",
  mark: xMark(),
})}
<section class="section on-light global-intro"><div class="container global-grid">
  <div><span class="eyebrow">Connected beyond borders</span><h2 class="h2">One connected process. A wider perspective.</h2><p class="lead" style="color:var(--ink)">Distance should not get in the way of good collaboration.</p><p>We use clear communication, shared project milestones and online meetings to keep work moving. From discovery and planning through delivery and ongoing support, clients know what is happening and what comes next.</p><p>Our work is delivered remotely. We do not claim to have offices or physical locations in countries where we have not established them.</p><a class="btn btn-primary" href="/contact/#enquiry">Discuss an international project</a></div>
  <div class="global-globe" role="img" aria-label="Abstract illustration of a connected global network"><div class="globe-core"><span>O</span></div><i class="orbit orbit-a"></i><i class="orbit orbit-b"></i><i class="orbit orbit-c"></i><span class="global-point point-a"></span><span class="global-point point-b"></span><span class="global-point point-c"></span><span class="global-caption">ORVEXA / CONNECTED WORLD</span></div>
</div></section>
<section class="section on-paper"><div class="container"><div class="section-head"><span class="eyebrow">How we collaborate</span><h2 class="h2">A consistent experience across time zones.</h2></div><div class="global-steps"><article><b>01</b><h3>Discover</h3><p>We learn about your goals, audience, context and constraints.</p></article><article><b>02</b><h3>Align</h3><p>We agree the scope, communication rhythm, milestones and deliverables.</p></article><article><b>03</b><h3>Deliver</h3><p>We share progress, gather feedback and test the work before handover.</p></article><article><b>04</b><h3>Support</h3><p>We discuss maintenance and next steps based on your project needs.</p></article></div></div></section>
${cta({ title: "Wherever you're building, let's talk.", text: "Tell us where your business is and what you want to achieve. We will explore whether ORVEXA is the right partner for the work." })}
`;
  return { path: "/global-reach/", current: "global-reach", title: `Global Reach | ${site.name}`, description: "Discover how ORVEXA INNOVATIONS collaborates remotely with businesses and clients across borders.", body };
}
