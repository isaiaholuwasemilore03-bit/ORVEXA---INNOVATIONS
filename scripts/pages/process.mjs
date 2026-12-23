import { esc } from "../lib/util.mjs";
import { xMark } from "../lib/art.mjs";
import { pageHero, cta, faq, slot, arrow } from "../lib/ui.mjs";

export default function processPage(ctx) {
  const { site, process: stages, faqs, images } = ctx;
  const timeline = stages.map((s) => `
  <article class="stage reveal" id="${s.id}" aria-labelledby="${s.id}-h">
    <div class="stage-num" aria-hidden="true">${s.number}</div>
    <div><span class="tag">Stage ${s.number}</span><h2 class="h2" id="${s.id}-h" style="margin-top:.8rem">${esc(s.title)}</h2><p class="lead" style="color:var(--ink)">${esc(s.short)}</p><p>${esc(s.body)}</p></div>
    <div><h3 style="font-size:.72rem;letter-spacing:.18em;text-transform:uppercase;color:var(--grey);font-weight:500;margin-bottom:.8rem">What happens</h3><ul>${s.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
  </article>`).join("");
  const body = `
${pageHero({
  eyebrow: "Our process",
  crumb: "Our Process",
  title: "A clear path from <span class=\"silver\">idea to launch, and beyond.</span>",
  lead: "Good projects are predictable in the right ways. Here is exactly how ORVEXA works, so you always know where things stand and what comes next.",
  mark: xMark(),
})}

<section class="section on-light" aria-label="Process stages" style="padding-top:clamp(2rem,5vw,4rem)">
  <div class="container timeline">${timeline}</div>
</section>

<section class="section on-dark" aria-labelledby="collab-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">Communication &amp; collaboration</span><h2 class="h2" id="collab-title">You will always know where things stand.</h2>
      <div style="margin-top:2rem;max-width:28rem">${slot(images, "process-collaboration", { ratio: "4 / 3", sizes: "(min-width: 900px) 30vw, 100vw" })}</div></div>
    <div class="reveal principles" style="grid-template-columns:1fr">
      ${[
        ["A named point of contact", "One person you can reach, who knows your project."],
        ["Agreed checkpoints", "Progress is shared at planned points, not only at the end."],
        ["Plain-language updates", "No jargon for its own sake: what was done, what is next, what we need from you."],
        ["Honest timelines", "If something changes, you hear about it early, with options."],
      ].map((p, i) => `<div class="principle" style="padding-left:0;border-left:0"><span class="n">0${i + 1}</span><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="section on-light" aria-labelledby="faq-title">
  <div class="container split">
    <div class="reveal"><span class="eyebrow">FAQ</span><h2 class="h2" id="faq-title">Questions about working together.</h2></div>
    <div class="reveal">${faq(faqs.process)}</div>
  </div>
</section>

${cta({ mark: xMark(), title: "Let's start with a conversation.", text: "Tell us what you are working towards. We will explain how the process would apply to your project." })}
`;
  return {
    path: "/process/", current: "process",
    title: `Our Process | ${site.name}`,
    description: "How ORVEXA INNOVATIONS works: discovery, planning, design and development, testing, launch and ongoing support, with clear communication at every stage.",
    body, extraLd: [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.process.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }],
  };
}
