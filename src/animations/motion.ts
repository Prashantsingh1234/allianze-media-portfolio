/**
 * Central motion architecture — the single source of truth for all animation
 * timing, easing, springs and stagger across the app. Components must pull from
 * here (or from `variants.ts`, which is built on top of this) rather than
 * hardcoding values, so the whole product shares one motion language.
 *
 * Values mirror the CSS custom properties in `styles/globals.css`
 * (`--duration-*`, `--ease-*`) so JS-driven and CSS-driven motion stay in sync.
 */

/** Durations in seconds (Framer Motion uses seconds). */
export const duration = {
  ultraFast: 0.12,
  fast: 0.18,
  normal: 0.28,
  slow: 0.42,
  slower: 0.6,
  hero: 0.75,
} as const;

/** Cubic-bezier easing curves. `premium` is the app-wide default. */
export const ease = {
  /** Default in/entrance curve — soft, confident settle. */
  premium: [0.22, 1, 0.36, 1],
  /** Slightly sharper decelerate — good for large entrances. */
  out: [0.16, 1, 0.3, 1],
  /** Symmetric in-out for reversible state changes. */
  inOut: [0.65, 0, 0.35, 1],
  /** Fast, short exits (~60–70% of entrance duration). */
  exit: [0.4, 0, 1, 1],
} as const;

/**
 * Spring presets — documented mass/stiffness/damping. Written without an
 * explicit `type: "spring"` so each preset is valid both as a Framer `transition`
 * (spring is inferred from stiffness) and as a `useSpring` config.
 */
export const spring = {
  /** Ambient / slow-follow layers (cursor light, parallax). */
  soft: { stiffness: 60, damping: 20, mass: 0.7 },
  /** General component entrances and lifts. */
  responsive: { stiffness: 260, damping: 24, mass: 0.5 },
  /** Magnetic elements + card tilt drift. */
  hover: { stiffness: 260, damping: 18, mass: 0.5 },
  /** Pointer-tracked card tilt. */
  tilt: { stiffness: 150, damping: 18, mass: 0.4 },
  /** Custom-cursor ring follow. */
  cursor: { stiffness: 380, damping: 32, mass: 0.4 },
  /** Scroll-linked indicators (progress bar/ring). */
  scrub: { stiffness: 120, damping: 30, mass: 0.3 },
} as const;

/** Stagger step (seconds) between siblings in a sequence. */
export const stagger = {
  tiny: 0.03,
  small: 0.055,
  medium: 0.08,
  large: 0.12,
} as const;
