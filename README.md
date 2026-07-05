# Allianze Media Portfolio

Production-ready React, TypeScript, Vite, and Tailwind website for Allianze Media.

## Stack

- React 19 + React Router
- TypeScript strict mode
- Vite 6
- Tailwind CSS 4
- Framer Motion, Lenis, Embla Carousel
- React Hook Form + Zod
- Vitest + React Testing Library
- Playwright

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run test
npm run test:unit
npm run build
npm run preview
npm run test:e2e
npm run validate
npm run qa
```

## Environment

Create `.env` from `.env.example`:

```bash
VITE_SITE_URL=https://www.allianzemedia.com
VITE_CONTACT_EMAIL=info@allianzemedia.com
VITE_CONTACT_PHONE=+971564081489
```

Only public `VITE_` values are used. Do not place secrets in this frontend project.

## Project Structure

- `src/components` - reusable UI, layout, route sections, and page modules
- `src/data` - verified company profile and structured page content
- `src/routes` - route-level pages and router configuration
- `src/lib` - environment and SEO helpers
- `src/hooks` - shared interaction and lifecycle hooks
- `src/providers` - theme, smooth-scroll, and query providers
- `src/styles` - global design system and responsive styling
- `public` - crawlable static assets, `robots.txt`, and `sitemap.xml`
- `tests/unit` - component and content tests
- `tests/e2e` - Playwright smoke tests
- `.github` - issue templates, PR checklist, and ownership hints
- `.vscode` - recommended local editor settings and extensions
- `docs` - architecture, design system, QA, deployment, and production notes

## QA Workflow

1. Run `npm run lint`.
2. Run `npm run typecheck`.
3. Run `npm run test`.
4. Run `npm run build`.
5. Run `npm run preview`.
6. Run `npm run test:e2e` after installing Playwright browsers with `npx playwright install`.
7. Run Lighthouse against the preview or deployed URL.

For a single pre-merge command, run `npm run validate`. For validation plus browser smoke tests, run `npm run qa`.

## Deployment

The app builds to `dist/` and can be deployed as a static SPA. See `docs/DEPLOYMENT.md`.

## Engineering Docs

- `CONTRIBUTING.md` - local setup, PR expectations, and review checklist
- `CHANGELOG.md` - project history and release notes
- `docs/ARCHITECTURE.md` - system boundaries, source map, data flow, and extension points
- `docs/DESIGN_SYSTEM.md` - visual principles, tokens, responsive rules, and accessibility rules
- `docs/COMPONENT_GUIDE.md` - component ownership and reuse guidelines
- `docs/TESTING.md` - unit, E2E, validation, and CI recommendations
- `docs/SEO.md` - metadata, structured data, and verification rules
- `docs/ACCESSIBILITY.md` - WCAG target and manual QA checklist
- `docs/PERFORMANCE.md` - performance targets and optimization strategy
- `docs/ENGINEERING_REPORT.md` - Prompt 10 review findings and future recommendations

## Verified Content Notes

The website uses only verified profile details for phone, email, website, services, team, stats, reviews, and positioning. Address, office hours, legal copy, social links, newsletter provider, CRM/backend, analytics, and map embed remain intentionally marked as replaceable placeholders until verified.
