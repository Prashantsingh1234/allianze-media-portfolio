# SEO

## Strategy

SEO is managed through verified metadata, static crawl assets, and structured data that avoids unsupported claims.

## Key Files

- `src/lib/seo/metadata.ts` builds route metadata and organization schema.
- `src/data/companyProfile.ts` stores verified company information.
- `public/robots.txt` and `public/sitemap.xml` support crawler discovery.
- Route modules set page-specific metadata where applicable.

## Rules

- Do not add unverifiable awards, client names, location details, reviews, ratings, or service guarantees.
- Keep title and description copy specific to the page intent.
- Keep structured data aligned with visible page content.
- Update `VITE_SITE_URL`, sitemap, and canonical URLs when the production domain changes.

## Validation

- Run `npm run build`.
- Inspect rendered metadata in the browser.
- Run Lighthouse SEO checks on the preview or deployed site.
- Validate structured data with an external validator before production launch.
