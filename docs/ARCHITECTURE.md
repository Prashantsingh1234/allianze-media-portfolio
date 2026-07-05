# Architecture

## Overview

This is a static, client-rendered React application built with Vite. The codebase is organized around route-level pages, reusable section components, typed content modules, and shared infrastructure for SEO, accessibility, animation, and theme behavior.

## System Boundaries

- The app is a public marketing website and does not contain server secrets.
- Contact submission is currently a verified frontend experience with integration-safe schema modeling.
- Newsletter, CRM, analytics, map embeds, and social links remain placeholders until production vendors and verified links are approved.
- Deployment output is the static `dist/` directory.

## Source Map

- `src/App.tsx` wires providers and router boundaries.
- `src/routes` owns route-level composition and lazy page modules.
- `src/components/layout` owns shell, footer, loaders, scroll progress, and floating actions.
- `src/components/navigation` owns global navigation and mobile disclosure behavior.
- `src/components/sections` owns reusable marketing sections used across pages.
- `src/components/contact` owns contact form, contact cards, and contact-page modules.
- `src/components/ui` owns low-level primitives such as buttons, skeletons, cards, and theme controls.
- `src/data` owns structured content and verified company facts.
- `src/lib` owns environment, utilities, and metadata helpers.
- `src/hooks` owns reusable browser-interaction behavior.
- `tests/unit` and `tests/e2e` own automated verification.

## Data Flow

Structured content starts in `src/data`, flows into route or section components, and is rendered through typed props. Keep business facts in data modules instead of hard-coding them inside JSX.

## Routing

Route paths live in `src/routes/paths.ts`. Page routes are lazily loaded where useful to keep the initial bundle lean.

## Forms

The contact form schema and defaults live in `src/components/contact/contactFormModel.ts`. Reuse this model for future CRM or API integration so the frontend and backend validation contract stays aligned.

## Extension Points

- Add new public pages through `src/routes/paths.ts`, `src/routes/AppRouter.tsx`, and a focused route module.
- Add new reusable UI through `src/components/ui` or a feature-specific component folder.
- Add new content through typed modules in `src/data`.
- Add new browser behavior through `src/hooks`.

## Non-Goals

- Do not add backend secrets or private API calls to the client.
- Do not add unverified brand claims for SEO gains.
- Do not convert this app to a full-stack architecture unless backend requirements are approved.
