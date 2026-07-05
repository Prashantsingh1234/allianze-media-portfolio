# Deployment Guide

## Production Build

```bash
npm ci
npm run validate
npm run build
```

The deployable output is `dist/`.

## Required Environment Variables

```bash
VITE_SITE_URL=https://www.allianzemedia.com
VITE_CONTACT_EMAIL=info@allianzemedia.com
VITE_CONTACT_PHONE=+971564081489
```

Do not add private API keys or secrets to `VITE_` variables.

## Vercel

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm ci`
- SPA fallback: enabled automatically by Vercel for Vite projects when configured as a static app

## Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Add a SPA redirect rule if needed:

```txt
/* /index.html 200
```

## Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Node version: current LTS

## Static Hosting

Upload the contents of `dist/` and configure all unknown routes to serve `index.html`.

## Pre-Launch Checklist

- Confirm verified office address, business hours, and social links.
- Replace legal placeholder content after legal review.
- Connect contact form to CRM, email, or API endpoint.
- Connect newsletter form to verified email provider.
- Add production analytics and cookie/privacy disclosures if required.
- Run Lighthouse against the deployed URL.
- Run Playwright smoke tests after deployment.
