# ORVEXA full-site redesign

This package contains a coordinated redesign across the shared design system and all generated page templates.

## Design direction
- Original ORVEXA black, warm-white and gold palette retained.
- Reference-informed editorial structure: bold hero, concise intro, service cards, selected work, process stages, studio/approach section, feedback and strong contact CTA.
- Shared page hero, typography, cards, spacing, navigation and footer styling applied across Home, About, Services, Portfolio, Process, Careers, Contact, Privacy, Terms and the 404 page.
- Responsive desktop, tablet and mobile layouts.

## Build and checks
- `npm run build` generates 10 pages in `dist/`.
- `node scripts/check.mjs` checks generated pages and internal references.
- Contact form delivery remains dependent on the documented environment variables; do not claim it sends email until configured and tested.
- Sample testimonials and placeholder portfolio items remain identified as such. Replace only with verified client material.
