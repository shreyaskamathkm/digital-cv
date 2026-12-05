# AGENTS.md

This repo is Shreyas Kamath's React/Vite digital CV. It is a single-page portfolio, not a product. "Verify" means build, lint, check the rendered page at desktop and mobile, and run Lighthouse.

## Layout

```
src/
  components/   page sections
  data/cv.js    shipped copy and facts
  styles/       global, hero, navbar, sections, variables
  utils/        analytics
mockups/
  blueprint.html       selected static mockup
  data.js              mockup copy, mirrors src/data/cv.js
  index.html           concept index
  preview-blueprint.jpg
  signal.html          unselected concept, archived
  dossier.html         unselected concept, archived
public/
  images/shreyas-portrait.jpg
  favicon.svg
.private/        review notes, gitignored
```

- `src/data/cv.js` is the single source of truth for shipped copy. Do not hardcode copy in components.
- `mockups/data.js` and `mockups/blueprint.html` must mirror the shipped CV.
- `.private/` is never deployed. It holds the decision sheet and claim review.
- Signal and Dossier are unselected concepts. Do not treat them as shipped.

## Commands

```sh
npm install
npm run dev
npm run build
npm run lint
npm run preview
```

Use `npm run build && npm run lint` before claiming done.

The site deploys to GitHub Pages from `dist/` with `npm run deploy`. Do not deploy unless asked.

## Facts

- Source of truth: `/mnt/B6240ED0240E9391/work/Resume/shreyas/profile/career-profile.md` and `/mnt/B6240ED0240E9391/work/Resume/shreyas/Staff-ML-Engineer-Shreyas.tex`.
- Read `.private/decision-sheet.md` and `.private/content-review.md` before changing role claims.
- Never invent a number, tool, title, date, or outcome. If a claim needs a metric, ask.
- Public evidence only. Do not publish employer product-performance deltas. Use scope, engineering decisions, qualitative outcomes, and public artifacts (papers, patents, datasets, grants).
- Do not expose internal tool or repo names, internal model architecture names or versions, vendor or licensing issues, unannounced roadmap, class taxonomy, team dynamics, or sensitive internal numbers.
- Do not claim Shreyas wrote the production serving service. The TensorRT/FP16 work was a recommendation and validation; the serving team implemented it.
- Do not say "open to staff roles" or "tech lead." Do not claim ownership he did not have.
- Use team credit: "I led" or "we shipped." Use "helped" or "contributed" where the work was shared.

Current public evidence:

- 22 peer-reviewed papers, 5 granted patents, 4 pending applications, 680+ citations.
- Granted patents: 11,922,669; 12,664,756; 11,450,087; 12,743,938; 12,802,240.
- Hero stats order: 10 yrs, 5 yrs, Ph.D., 22 papers, 5 patents, 680+ citations.

## Narrative

- Senior MLE is the flagship: four-row at-a-glance, four numbered beats, reflection, amber accents.
- CVE II and CVE I are field notes: four-row at-a-glance, four numbered beats, no reflection, blue accents.
- Tufts, Rapiscan, and UTSA are brief roles: single glance paragraph, short prose, gray accents, no beats.
- Hero: name, role line, lede, CTAs, portrait card, full-width stats. Keep the portrait tied to the text block and ending at the email button. Do not let it stretch past the text.
- Remove em dashes and en dashes from shipped copy.

## Voice

- First person. Direct. No AI tells, no "not X but Y" padding, no restating closers.
- Labels and microcopy stay short. Body copy stays readable.
- Use "junior ML engineers" plural, no counts.
- Positioning: research background, research to production, technical direction, infrastructure other engineers use, data to deployment.

## Code and design

- React function components. Copy lives in `src/data/cv.js`.
- Tokens live in `src/styles/variables.css`. Section styles live in `src/styles/sections.css` and `Hero.css`.
- Keep the Blueprint system: deep navy grid, amber accent, Space Grotesk and IBM Plex, technical but restrained.
- Reuse existing patterns before adding a new component or dependency.
- Accessibility: semantic headings, alt text, visible focus, contrast, reduced motion. Do not add motion that ignores `prefers-reduced-motion`.

## Verify

- `npm run build && npm run lint`
- Lighthouse target: 100 for Accessibility, Best Practices, and SEO.
- Check 1440px desktop and 390px mobile.
- Regenerate `mockups/preview-blueprint.jpg` after hero or above-the-fold changes.
- Check external links touched by the change.

## Git

- Commit only when asked. Do not push, open a pull request, or merge.
- Stage explicit paths. Never `git add -A` or `git add .`.
- Conventional Commits: `<type>(<scope>): <imperative summary>` at 72 characters or fewer.
- Do not use `push --force`, `reset --hard`, `clean -fd`, `checkout -- .`, or rewrite history.
- Keep copy edits separate from refactors.
- The EB1A DOCX in the repo root is not part of the site. Do not commit or modify it unless asked.
