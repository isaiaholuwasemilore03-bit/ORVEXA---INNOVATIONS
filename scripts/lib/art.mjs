/* Original SVG artwork. Everything here is drawn in code, so there are no licensing questions. */

const bez = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

/** Hero: the X as two crossing paths, with one gold line breaking away along four stages. */
export function heroArt() {
  const P = [[40, 548], [250, 548], [560, 430], [548, 170]];
  const stages = [
    { t: 0.12, label: "DISCOVER" },
    { t: 0.38, label: "DESIGN" },
    { t: 0.66, label: "BUILD" },
    { t: 0.93, label: "LAUNCH" },
  ];
  const dots = stages
    .map((s, i) => {
      const [x, y] = bez(...P, s.t);
      const below = i < 2;
      const tx = below ? x + 12 : x + 14;
      const ty = below ? y + 22 : y + 4;
      return `<g class="dot"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="#0a0a0b" stroke="#c9a45c" stroke-width="1.4"/>
      <text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" fill="#c5c8cd" stroke="#0a0a0b" stroke-width="4" paint-order="stroke" font-family="Sora, sans-serif" font-size="9.5" letter-spacing="2.2">0${i + 1} ${s.label}</text></g>`;
    })
    .join("");
  let grid = "";
  for (let i = 0; i <= 12; i++) {
    const p = i * 50;
    grid += `<line x1="${p}" y1="0" x2="${p}" y2="600"/><line x1="0" y1="${p}" x2="600" y2="${p}"/>`;
  }
  return `<svg viewBox="0 0 600 600" role="img" aria-label="Abstract graphic: two silver paths crossing to form an X, with a gold line curving away from them through four stages: discover, design, build, launch." xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="hg-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5f7"/><stop offset=".45" stop-color="#b9bdc4"/><stop offset="1" stop-color="#5b5f67"/></linearGradient>
    <linearGradient id="hg-b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9dbe0"/><stop offset=".5" stop-color="#3a3b40"/><stop offset="1" stop-color="#1a1a1d"/></linearGradient>
    <linearGradient id="hg-g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#6b5428"/><stop offset=".5" stop-color="#e2c98d"/><stop offset="1" stop-color="#c9a45c"/></linearGradient>
    <radialGradient id="hg-fade" cx=".5" cy=".5" r=".55"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="hg-mask"><rect width="600" height="600" fill="url(#hg-fade)"/></mask>
  </defs>
  <g stroke="#ffffff" stroke-opacity=".07" stroke-width="1" mask="url(#hg-mask)">${grid}</g>
  <polygon points="92,128 190,128 520,472 422,472" fill="url(#hg-a)"/>
  <polygon points="420,128 520,128 190,472 92,472" fill="url(#hg-b)" stroke="#8a8e96" stroke-opacity=".5" stroke-width="1"/>
  <path class="arc" d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" fill="none" stroke="url(#hg-g)" stroke-width="3.2" stroke-linecap="round"/>
  ${dots}
  <g fill="#9a9ea6" font-family="Sora, sans-serif" font-size="9" letter-spacing="2"><text x="0" y="14">ORVEXA / 00</text><text x="600" y="14" text-anchor="end">NEXT →</text></g>
</svg>`;
}

/** Large outline X used behind page heroes and CTAs. */
export function xMark({ gold = true } = {}) {
  return `<svg viewBox="0 0 600 600" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.2">
    <polygon points="92,128 190,128 520,472 422,472"/><polygon points="420,128 520,128 190,472 92,472"/>
    <polygon points="140,168 238,168 470,430 372,430" stroke-opacity=".08"/>
  </g>
  ${gold ? `<path d="M30 560 C230 556 560 450 548 170" fill="none" stroke="#c9a45c" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>` : ""}
</svg>`;
}

const G = "#1a1a1d";
const L = "#c5c8cd";
const frame = (inner, label) => `<svg class="ph-art" viewBox="0 0 800 550" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
  <rect width="800" height="550" fill="${G}"/>
  <g stroke="#fff" stroke-opacity=".05">${Array.from({ length: 17 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="550"/>`).join("")}${Array.from({ length: 12 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="800" y2="${i * 50}"/>`).join("")}</g>
  ${inner}
</svg>`;
const win = (x, y, w, h, body) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#101012" stroke="${L}" stroke-opacity=".35"/>
  <line x1="${x}" y1="${y + 26}" x2="${x + w}" y2="${y + 26}" stroke="${L}" stroke-opacity=".25"/>
  <circle cx="${x + 14}" cy="${y + 13}" r="3" fill="${L}" opacity=".5"/><circle cx="${x + 27}" cy="${y + 13}" r="3" fill="${L}" opacity=".3"/><circle cx="${x + 40}" cy="${y + 13}" r="3" fill="${L}" opacity=".2"/>${body}</g>`;
const bar = (x, y, w, h = 8, o = 0.3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${L}" opacity="${o}"/>`;
const box = (x, y, w, h, o = 0.3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${L}" stroke-opacity="${o}"/>`;
const gold = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="2" fill="#c9a45c"/>`;

/** Ten different wireframe compositions for the ten empty portfolio slots. */
export function projectArt(i) {
  const k = i % 10;
  const v = {
    0: () => win(110, 90, 580, 370, bar(140, 150, 300, 18, 0.55) + bar(140, 180, 220, 18, 0.55) + bar(140, 220, 260, 6) + bar(140, 234, 200, 6) + gold(140, 262, 70) + box(480, 140, 180, 150) + box(140, 320, 150, 100) + box(310, 320, 150, 100) + box(480, 320, 180, 100)),
    1: () => win(90, 80, 620, 390, [0, 1, 2, 3].map((c) => box(120 + c * 145, 150, 125, 150) + bar(120 + c * 145, 312, 90) + bar(120 + c * 145, 328, 50, 6, 0.2)).join("") + bar(120, 112, 160, 8, 0.5) + [0, 1, 2, 3].map((c) => box(120 + c * 145, 370, 125, 70, 0.2)).join("")),
    2: () => win(80, 90, 640, 370, box(100, 130, 120, 310, 0.25) + [0, 1, 2].map((c) => box(245 + c * 150, 130, 135, 70)).join("") + `<polyline points="245,400 300,360 360,380 420,320 480,340 540,270 600,300 690,240" fill="none" stroke="${L}" stroke-opacity=".7"/><polyline points="245,420 320,400 400,410 480,380 560,385 690,350" fill="none" stroke="#c9a45c" stroke-opacity=".8"/>` + box(245, 225, 445, 195, 0.2)),
    3: () => [0, 1, 2].map((p) => `<rect x="${150 + p * 190}" y="${p === 1 ? 70 : 110}" width="170" height="${p === 1 ? 410 : 330}" rx="20" fill="#101012" stroke="${L}" stroke-opacity=".4"/>` + bar(170 + p * 190, (p === 1 ? 70 : 110) + 40, 90, 12, 0.5) + box(170 + p * 190, (p === 1 ? 70 : 110) + 80, 130, 90, 0.3) + bar(170 + p * 190, (p === 1 ? 70 : 110) + 190, 120) + bar(170 + p * 190, (p === 1 ? 70 : 110) + 206, 80, 6, 0.2)).join(""),
    4: () => win(120, 90, 560, 370, box(150, 130, 400, 34, 0.5) + [0, 1, 2, 3].map((r) => bar(150, 190 + r * 62, 260, 10, 0.6) + bar(150, 208 + r * 62, 380, 5, 0.2) + bar(150, 220 + r * 62, 330, 5, 0.2)).join("") + gold(150, 178, 40)),
    5: () => win(100, 80, 600, 390, box(130, 120, 300, 200) + box(450, 120, 220, 94) + box(450, 226, 220, 94) + [0, 1, 2, 3, 4].map((c) => box(130 + c * 108, 340, 96, 96, 0.25)).join("")),
    6: () => win(110, 95, 580, 360, `<circle cx="260" cy="270" r="62" fill="none" stroke="${L}" stroke-opacity=".5"/><circle cx="260" cy="270" r="30" fill="none" stroke="#c9a45c" stroke-opacity=".8"/>` + bar(380, 190, 240, 14, 0.55) + bar(380, 220, 200, 7) + bar(380, 236, 230, 7) + bar(380, 252, 180, 7) + box(380, 300, 120, 40) + box(512, 300, 108, 40, 0.15)),
    7: () => win(80, 70, 640, 410, bar(110, 120, 520, 120, 0.1) + bar(130, 150, 280, 20, 0.55) + bar(130, 182, 200, 8) + gold(130, 210, 60) + [0, 1, 2].map((c) => box(110 + c * 180, 270, 160, 170, 0.3)).join("")),
    8: () => win(100, 90, 600, 370, box(125, 125, 120, 310, 0.25) + [0, 1, 2, 3, 4, 5].map((r) => bar(260, 140 + r * 48, 410, 30, r % 2 ? 0.08 : 0.16)).join("") + gold(125, 125, 120)),
    9: () => win(110, 85, 580, 380, bar(150, 135, 180, 12, 0.5) + [0, 1, 2].map((r) => box(150, 175 + r * 70, 500, 50, 0.3)).join("") + box(150, 385, 170, 44, 0.6) + gold(150, 383, 170)),
  };
  return frame(v[k]());
}

/** Generic blueprint placeholder for non-portfolio image slots. */
export function blueprintArt() {
  return frame(`<g fill="none" stroke="${L}" stroke-opacity=".28"><polygon points="250,110 330,110 560,440 480,440"/><polygon points="480,110 560,110 330,440 250,440"/></g><path d="M170 470 C300 470 560 400 600 160" fill="none" stroke="#c9a45c" stroke-opacity=".7" stroke-width="1.4"/>`);
}

export const silhouette = `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="22" r="10" fill="none" stroke="#c5c8cd" stroke-width="1.2"/><path d="M12 58c2-12 10-18 20-18s18 6 20 18" fill="none" stroke="#c5c8cd" stroke-width="1.2"/></svg>`;
