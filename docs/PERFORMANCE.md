# Performance

## Targets

- Lighthouse performance should stay at or above 90 on the production homepage.
- Accessibility, Best Practices, and SEO should stay at or above 95.
- JavaScript bundles should remain route-aware and dependency-light.

## Current Strategy

- Vite production builds with code splitting.
- Lazy route loading limits initial route cost.
- Static public assets are crawlable and CDN-friendly.
- Motion libraries are used intentionally for premium interactions.
- Reduced-motion users receive simpler behavior.

## Review Checklist

- Run `npm run build` before shipping.
- Run Lighthouse against `npm run preview` or the deployed URL.
- Inspect bundle impact before adding dependencies.
- Prefer CSS and existing components for simple animation and layout needs.
- Keep images compressed, correctly sized, and supplied with meaningful alt text.

## Known Future Work

- Add a bundle visualizer when asset-heavy case studies or media galleries are introduced.
- Replace placeholder newsletter behavior only after provider performance impact is reviewed.
- Add production monitoring once hosting and analytics vendors are approved.
