# Component Guide

## Layout Components

- `ShellLayout` wraps the app with header, footer, skip link, route transition, scroll progress, and floating actions.
- `Container` standardizes page width and spacing.
- `SiteFooter` owns verified footer navigation, contact details, newsletter placeholder copy, and legal links.

## Navigation Components

- `SiteHeader` owns desktop and mobile navigation.
- Use route constants from `src/routes/paths.ts`; do not hard-code internal links.

## UI Primitives

- `Button`, `Card`, `Skeleton`, and `ThemeToggle` provide base UI patterns.
- Extend primitives with props or composition before adding visually similar duplicates.

## Section Components

- Marketing sections should receive typed content or import from `src/data`.
- Keep route files responsible for composition, not detailed layout logic.

## Contact Components

- `ContactForm` renders the lead form and uses `contactFormSchema` from `contactFormModel.ts`.
- `ContactInfoCards` uses `useClipboard` for copy interactions.
- Future submission integrations should reuse `ContactFormValues`.

## Testing Guidance

- Add unit tests for form validation, data rendering, and keyboard states.
- Add Playwright coverage for new critical conversion or navigation paths.
