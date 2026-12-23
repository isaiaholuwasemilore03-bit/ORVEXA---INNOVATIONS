import { esc } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { slot, pageHero, cta, arrow } from "../lib/ui.mjs";
import { teamPreview } from "./home.mjs";

export default function about(ctx) {
  const { site, images } = ctx;
  const values = [
    ["Innovation", "We look for better ways to solve problems and stay curious about what technology makes possible."],
    ["Integrity", "Honest advice, honest timelines and honest reporting, including when the honest answer is “not yet”."],
    ["Excellence", "We care about the details, and we check our work before it reaches you."],
    ["Creativity", "Original thinking in design and strategy, so your business does not look like everyone else's."],
    ["Collaboration", "We work with you, not at you. Your knowledge of your business shapes the result."],
    ["Continuous improvement", "Every project teaches us something. We keep refining how we work."],
  ];
  const body = `
${pageHero({
  eyebrow: "About us",
  crumb: "About Us",
  title: "Technology and creativity, <span class=\"silver\">in service of business progress.</span>",
  lead: "ORVEXA INNOVATIONS is a digital innovation, technology and business growth company. Here is what we believe and how we work.",
  mark: xMark(),
})}

<section class="section on-light" aria-labelledby="story-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">Our story</span><h2 class="h2" id="story-title">Built on a simple idea: progress should be practical.</h2></div>
    <div class="reveal">
      <p class="lead" style="color:var(--ink)">Many businesses have ambition and a clear idea of where they want to go. What they often lack is a dependable partner who can connect the right technology, design and strategy.</p>
      <p>ORVEXA exists to be that partner. We bring together web design and development, e-commerce, search visibility, software, digital marketing and online presence, so that businesses do not have to coordinate several providers to move forward.</p>
      <p>Our name and our slogan, <em>Building What’s Next</em>, describe the work: helping businesses take the next step, whether that is a first website, a better store, a new product or a stronger presence online.</p>
      <p class="muted" style="font-size:.95rem">A fuller founder story, with dates and milestones, will be added here once it is confirmed. We will not publish claims we cannot stand behind.</p>
      <div style="margin-top:2.5rem">${slot(images, "about-story", { ratio: "16 / 9", sizes: "(min-width: 900px) 55vw, 100vw" })}</div>
    </div>
  </div>
</section>

<section class="mission-vision" aria-label="Mission and vision">
  <div class="mv-panel dark reveal"><span class="eyebrow">Our mission</span><p class="h2">To empower businesses through innovative technology and thoughtful digital solutions that create meaningful opportunities for progress.</p></div>
  <div class="mv-panel graph reveal"><span class="eyebrow">Our vision</span><p class="h2">To become a trusted international technology and digital innovation company, helping businesses build stronger futures through creativity, innovation and technology.</p></div>
</section>

<section class="section on-light" aria-labelledby="values-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Our values</span><h2 class="h2" id="values-title">What we hold ourselves to.</h2></div>
    <ul class="values-list reveal">${values.map((v, i) => `<li><span class="n">0${i + 1}</span><h3>${v[0]}</h3><p>${v[1]}</p></li>`).join("")}</ul>
  </div>
</section>

<section class="section on-paper" aria-labelledby="phil-title">
  <div class="container split even">
    <div class="reveal"><span class="eyebrow">Philosophy &amp; approach</span><h2 class="h2" id="phil-title">Start with the problem. Choose the tool second.</h2></div>
    <div class="reveal">
      <p>We do not begin with a template or a favourite platform. We begin with your business: what you offer, who needs it and what is in the way.</p>
      <p>From there we recommend the simplest solution that will do the job well, whether that is a well-built Wix or Squarespace site, a Shopify store, a WordPress build or custom software. We are open about trade-offs and about what we would not recommend.</p>
      <p>And we treat launch as the start of the relationship, not the end of it.</p>
      <a class="link-arrow" href="/process/">How we work →</a>
    </div>
  </div>
</section>

<section class="section on-dark" aria-labelledby="lead-title">
  <div class="container">
    <div class="split">
      <div class="reveal"><span class="eyebrow">Leadership</span><h2 class="h2" id="lead-title">Leadership with a hands-on approach.</h2></div>
      <div class="reveal"><p class="lead">ORVEXA is led by people who stay close to the work. Leadership profiles will appear here once they are confirmed, with each person described accurately, in their own words, and with their consent.</p></div>
    </div>
  </div>
</section>

<section class="section on-graphite" id="team" aria-labelledby="team-title">
  <div class="container">
    <div class="section-head reveal"><span class="eyebrow">Team</span><h2 class="h2" id="team-title">The team.</h2></div>
    ${teamPreview(ctx)}
  </div>
</section>

<section class="section on-light" aria-labelledby="why-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">Why work with ORVEXA</span><h2 class="h2" id="why-title">A partner, not just a supplier.</h2></div>
    <div class="reveal">
      <ul class="offer-list">
        <li>One team across web, e-commerce, search, software and marketing</li>
        <li>Recommendations based on your goals, not on one platform or tool</li>
        <li>Plain-language communication and a named point of contact</li>
        <li>Testing and quality checks built into every project</li>
        <li>Clear written scope, so you know what you are buying</li>
        <li>Support after launch, agreed per project</li>
      </ul>
      <div class="btn-row" style="margin-top:2rem"><a class="btn btn-primary" href="/services/">Explore Our Services ${arrow}</a></div>
    </div>
  </div>
</section>

${cta({ mark: xMark(), title: "Let's talk about what's next for your business." })}
`;
  return {
    path: "/about/", current: "about",
    title: `About Us | ${site.name}`,
    description: "Learn about ORVEXA INNOVATIONS: our mission, vision, values and approach to helping businesses evolve, innovate and grow through technology and digital solutions.",
    body,
  };
}
