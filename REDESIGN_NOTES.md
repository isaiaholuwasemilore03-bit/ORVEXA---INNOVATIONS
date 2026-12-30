# MERQVANT INNOVATION — redesign notes

## Homepage direction
- Refined black, gold and white visual identity with more restrained, consistent typography.
- Hero section uses a concise headline, supporting copy and clear calls to action.
- Selected Work uses the supplied editorial case-study composition for every featured project: large desktop preview, overlapping device preview, numbered project label, category, title, summary, services and a View Project link.
- Five-person team presentation: founder portrait plus the four supplied team photographs and names.
- Security announcement ticker scrolls continuously across the top of every page; reduced-motion preferences are respected.
- Homepage includes About, Services, Selected Work, Team, Process, Why MERQVANT, Global Reach, supporting brand story, feedback and final contact CTA sections.

## Team photographs
The four team portraits are cropped from the four photographs supplied by the site owner. No AI-generated replacements are used for these four team members. Names are shown as supplied. Role titles remain generic until confirmed.

## Deployment
- Build: `npm run build`
- Validation: `node scripts/check.mjs`
- Build output is generated in `dist/`; do not upload `dist/` as source.
- Cloudflare Worker deployment remains configured through `wrangler.jsonc`.
