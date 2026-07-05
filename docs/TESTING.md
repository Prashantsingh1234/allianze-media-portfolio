# Testing

## Test Layers

- `npm run lint` enforces static code quality.
- `npm run typecheck` verifies TypeScript project references.
- `npm run test` runs Vitest unit and component tests.
- `npm run test:e2e` runs Playwright browser smoke tests.
- `npm run build` verifies production compilation.
- `npm run validate` runs lint, typecheck, unit tests, and build.
- `npm run qa` runs validation plus Playwright.

## Unit Tests

Use unit tests for:

- Form schema behavior.
- Route and content rendering.
- Component state behavior.
- Utility functions and metadata helpers.

## End-to-End Tests

Use Playwright for:

- Navigation and page availability.
- Contact form flows.
- Theme, mobile menu, and keyboard behavior.
- Conversion paths across critical routes.

## CI Recommendation

Run `npm ci`, `npm run validate`, and `npm run test:e2e` on pull requests. Upload Playwright traces and screenshots only on failures.
