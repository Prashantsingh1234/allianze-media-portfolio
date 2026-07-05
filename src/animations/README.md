# Motion Architecture

One centralized motion language for the whole app. Everything animated should
pull from here so timing, easing and springs stay consistent.

## Files
- **`motion.ts`** — source of truth: `duration`, `ease`, `spring`, `stagger` tokens.
- **`variants.ts`** — reusable Framer `Variants` built on `motion.ts`; also re-exports
  the tokens, so `@/animations/variants` is a one-stop barrel.

## Tokens (`motion.ts`)

### `duration` (seconds — mirrors CSS `--duration-*`)
`ultraFast 0.12` · `fast 0.18` · `normal 0.28` · `slow 0.42` · `slower 0.6` · `hero 0.75`

### `ease` (cubic-bezier)
- `premium [0.22,1,0.36,1]` — app-wide default (entrances, hovers, page).
- `out [0.16,1,0.3,1]` — sharper decelerate for large entrances.
- `inOut [0.65,0,0.35,1]` — reversible state changes.
- `exit [0.4,0,1,1]` — short exits.

### `spring` (mass/stiffness/damping — usable as `transition` **and** `useSpring` config)
- `soft 60/20/0.7` — ambient slow-follow (cursor light, atmosphere parallax).
- `responsive 260/24/0.5` — component entrances & lifts (HoverCard lift).
- `hover 260/18/0.5` — magnetic elements.
- `tilt 150/18/0.4` — pointer-tracked card tilt.
- `cursor 380/32/0.4` — custom-cursor ring follow.
- `scrub 120/30/0.3` — scroll-linked indicators (progress bar/ring).

### `stagger` (seconds)
`tiny 0.03` · `small 0.055` · `medium 0.08` · `large 0.12`

## Reusable variants (`variants.ts`)
`fadeUp` · `fadeIn` · `scaleIn` · `blurUp` · `springUp` · `maskRise`
(headline word rise) · `staggerContainer` (medium) · `staggerFast` (small).

## Engine responsibilities
- **Framer Motion (primary):** reveals, hover, cards, buttons, nav, modals/drawers,
  forms, page transitions, cursor, hero entrance + scroll-exit parallax, atmosphere.
- **GSAP:** installed, reserved for pinned/scrubbed scroll timelines. Not currently
  used — Framer + `useScroll`/`useTransform` cover present needs (see note below).
- **CSS keyframes:** long ambient loops only (`panel-float`, `energy-sweep`,
  `mesh-drift`, `marquee`, `badge-fade`) — cheap, GPU, paused by reduced-motion.

## Consumers (examples)
`Reveal`, `PageTransition`, `HoverCard`, `AnimatedHeading`, `HeroSection`,
`SectionHeader`, `TrustBar`, `Magnetic`, `CustomCursor`, `AtmosphereLayer`,
`ScrollProgress`, `BackToTopButton`.

## Accessibility & performance
- Every JS motion path checks `useReducedMotion()` / `prefers-reduced-motion`
  and the global CSS reduced-motion block neutralizes keyframes + transitions.
- Animate `transform`/`opacity`/`filter` only. Pointer/scroll work is rAF-batched
  or spring-smoothed; listeners are `{ passive: true }` and removed on unmount.
- Custom cursor + magnetic + tilt are gated to fine pointers (skipped on touch).

## Note on GSAP
GSAP is a dependency and ready for a specific pinned/scrubbed scene (e.g. a
case-study walkthrough). It is intentionally unused today: the site is
multi-route (not one long scroll), so Framer's `useScroll` covers the needed
continuity without a second engine. Add GSAP only for a concrete pinned timeline.
