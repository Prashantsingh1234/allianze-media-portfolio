# Design System

## Principles

- Premium, editorial, and confident.
- Dark-first visual language with strong contrast.
- Warm accent color used for conversion moments and proof points.
- Motion supports hierarchy but never blocks comprehension.
- Copy and UI must remain credible and verified.

## Tokens

Core visual tokens live in `src/styles/index.css`.

- Colors: background, foreground, muted text, borders, surfaces, and accent gradients.
- Type scale: responsive headings, section eyebrow text, body copy, and supporting labels.
- Spacing: section rhythm, cards, grids, and page containers.
- Radius and shadows: premium cards, chips, modals, and panels.
- Motion: transition timing, marquee behavior, reveal animations, and reduced-motion handling.

## Component Rules

- Use `Container` for page-width rhythm.
- Use shared section components before building one-off layouts.
- Use semantic elements before generic `div` wrappers.
- Preserve visible focus states.
- Keep CTA labels consistent with the conversion strategy.

## Responsive Rules

- Design mobile-first, then enhance for tablet and desktop.
- Navigation, contact actions, grids, and cards must remain usable at narrow widths.
- Avoid horizontal overflow and fixed-width content.

## Accessibility Rules

- Meet WCAG AA contrast for text and interactive controls.
- Do not rely on color alone for meaning.
- Respect `prefers-reduced-motion`.
- Make overlays, menus, and skip links keyboard accessible.
