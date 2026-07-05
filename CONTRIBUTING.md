# Contributing

Thanks for improving the Allianze Media portfolio. Keep changes focused, verified, and production-safe.

## Local Setup

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` if you need local site metadata overrides. Only use public `VITE_` variables in this frontend.

## Branch and PR Rules

- Keep pull requests scoped to one feature, bug fix, or documentation update.
- Do not introduce unverified company claims, addresses, client names, social links, or performance stats.
- Include screenshots or recordings for visible UI changes.
- Update relevant docs when architecture, scripts, content structure, deployment, SEO, or testing changes.
- Run `npm run validate` before opening a PR.
- Run `npm run test:e2e` for routing, layout, form, or browser-behavior changes.

## Code Standards

- Prefer reusable components, typed data modules, and centralized configuration over page-local duplication.
- Keep route modules thin; move reusable content to `src/data` and reusable behavior to `src/hooks`.
- Use semantic HTML, keyboard-accessible interactions, and reduced-motion fallbacks.
- Avoid adding dependencies unless they remove meaningful complexity.
- Do not store secrets, private API keys, or CRM credentials in this repository.

## Review Checklist

- TypeScript is strict and free of `any` unless justified.
- New UI follows the design tokens in `src/styles/index.css`.
- Copy and metadata match verified business information.
- Unit tests cover logic-heavy behavior.
- Playwright covers critical user journeys when behavior changes.
