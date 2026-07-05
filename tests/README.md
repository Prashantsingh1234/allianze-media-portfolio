# Testing Strategy

This project includes a layered QA setup:

- Unit/component tests: `npm run test`
- End-to-end smoke tests: `npm run test:e2e`
- Production validation bundle: `npm run validate`

The Playwright suite expects browser binaries to be installed in the host environment. Run `npx playwright install` once on a deployment or QA machine before `npm run test:e2e`.
