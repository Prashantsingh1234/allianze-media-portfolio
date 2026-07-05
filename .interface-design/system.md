# Allianze Media — Design Foundation (Source of Truth)

> **Direction: "Editorial Atelier" — Dubai gold-hour luxury.**
> Locked in Part 1A. Every component built from Part 1B onward MUST inherit these
> decisions. Business content is fixed (see `src/data/*`, derived from the company
> profile) — this document governs *presentation only*, never facts.

---

## 1. Intent

- **Who:** A founder / marketing lead evaluating a Dubai agency to entrust their
  brand to. Skeptical, design-literate, deciding in seconds whether this team has taste.
- **Must accomplish:** Believe "if they built this, they can build mine," then book a call.
- **Feel:** Premium, warm, confident, minimal, timeless. Gallery, not dashboard.
  Authority from typography + whitespace, not color or effects.

The website is the agency's strongest portfolio piece.

---

## 2. Color System

Single accent (**brass**). No blue+orange duet. Warm neutrals, never pure black/white.
Color carries meaning (accent = emphasis, growth, action); greys build structure.

### Light (default)
| Token | Hex | Use |
|---|---|---|
| `--canvas` | `#F6F3EC` | Page background (limestone ivory) |
| `--surface` | `#FFFFFF` | Cards / raised paper |
| `--surface-2` | `#FBF9F3` | Inset / alternate sections |
| `--ink` | `#181612` | Primary text (warm near-black) |
| `--ink-2` | `#5C564B` | Secondary text |
| `--ink-3` | `#8A8275` | Tertiary / labels |
| `--line` | `rgba(24,22,18,0.12)` | Hairline borders (the editorial backbone) |
| `--line-strong` | `rgba(24,22,18,0.22)` | Emphasis dividers |
| `--accent` | `#B0832E` | Brass — lines, fills, large emphasis, icons |
| `--accent-text` | `#6F5217` | Brass for small text on light (≥4.5:1 — verify in 1B) |
| `--accent-soft` | `rgba(176,131,46,0.10)` | Accent wash / hover bed |

### Dark (warm counterpart — NOT an inversion)
| Token | Hex | Use |
|---|---|---|
| `--canvas` | `#14110C` | Warm obsidian (never `#000`) |
| `--surface` | `#1C1812` | Cards |
| `--surface-2` | `#221D15` | Inset |
| `--ink` | `#F3EEE3` | Primary text (ivory) |
| `--ink-2` | `#B6AE9E` | Secondary |
| `--ink-3` | `#857C6C` | Tertiary |
| `--line` | `rgba(243,238,227,0.14)` | Hairlines |
| `--accent` | `#D6A85A` | Brass (text-safe on obsidian) |

**Rules:** same hue across surfaces — shift lightness only. Functional color
(success/error) must pair with icon/text, never color alone. Verify every
foreground/background pair ≥ 4.5:1 (AA) with the contrast tool before shipping.

---

## 3. Typography

- **Display:** **Fraunces** (variable serif) — headlines, section titles, big numbers.
  High optical contrast, `opsz` enabled, weight 400–600, tight tracking on large sizes.
- **Body / UI:** **Inter** — paragraphs, labels, buttons, nav. Weight 400/500/600.
- **Data / metrics:** Inter with `font-variant-numeric: tabular-nums` for stat alignment.

| Role | Family | Size (clamp) | Weight | Tracking |
|---|---|---|---|---|
| Display XL (hero) | Fraunces | `clamp(2.75rem, 7vw, 6.5rem)` | 500 | `-0.02em` |
| Display (section) | Fraunces | `clamp(2.25rem, 4.5vw, 4rem)` | 500 | `-0.015em` |
| Title (card) | Fraunces | `1.35rem` | 500 | `-0.01em` |
| Body L | Inter | `1.125rem` | 400 | `0` · line-height 1.7 |
| Body | Inter | `1rem` | 400 | `0` · line-height 1.65 |
| Label / eyebrow | Inter | `0.78rem` | 600 | `0.14em` uppercase |

Measure 60–75ch desktop, 35–60ch mobile. Headlines wrap, never truncate.

---

## 4. Spacing & Layout

- **Base unit:** 8px. Use multiples only.
- **Section rhythm:** `clamp(7rem, 12vw, 11rem)` vertical — whitespace is luxury.
- **Container:** `max-width: 78rem`; gutters `clamp(1.25rem, 5vw, 3rem)`.
- **Rhythm tiers:** micro 8 · component 16/24 · group 40/48 · section 112–176.
- **Layout philosophy:** break the grid. Alternate left/right compositions, offset
  cards, asymmetric editorial columns. Never "grid after grid." CSS Grid for layout,
  Flexbox for components.

### Layout primitives (implemented, reuse these)
- **Containers:** `.container-content` (78rem) · `.container-wide` (88rem) ·
  `.container-reading` (44rem ≈ 70ch body measure). All center + use `--gutter`.
- **Grid:** `.grid-12` = responsive **4 (mobile) → 8 (tablet) → 12 (desktop)** columns,
  gap `--grid-gap`. Desktop spans: `.col-3…col-9`, starts `.col-start-2/3`.
- **Rhythm:** `.section-y` / `padding-block: var(--section-y)` — the one section rhythm
  (`clamp(4.5rem, 8vw, 9rem)`). All major sections route through this token.
- **Seams:** `.section-seam` / `.section-seam-up` — soft canvas→surface fade between
  stacked bands so sections never meet on a hard edge.

---

## 5. Depth (ONE strategy, committed)

**Borders + surface tint**, with a single whisper shadow tier. No glassmorphism,
no blur cards, no heavy drop shadows.

- `--radius`: 2 (controls) · 12 (cards) · 999 (pills). Large radius only on large elements.
- `--shadow`: `0 1px 2px rgba(24,22,18,.04), 0 12px 30px rgba(24,22,18,.06)` (whisper).
- Elevation = surface tint step + hairline, not shadow stacking.

---

## 6. Motion Language

- Micro-interactions 150–250ms; transitions ≤400ms; easing `cubic-bezier(0.22,1,0.36,1)`.
- `transform`/`opacity` only. Always honor `prefers-reduced-motion`.
- Signature reveals: **masked line-rise** for headlines; **hairline draw** for dividers;
  **brass underline** sweep on links. One or two animated elements per view — never decorate.
- Cursor: keep the difference-blend lens but tuned subtle (timeless > trendy).

---

## 7. Signature — "The Growth Thread"

One continuous **brass hairline** that:
1. originates at the logo mark,
2. threads down through the hero into the first section,
3. becomes the numbered section markers (`01`–`10`),
4. resolves into the footer.
It **draws/advances on scroll** (scroll-progress bound). Embodies *Allianze* (alliance =
a connecting line) and *Your Growth* (it climbs). This is the ownable element — it must
appear in ≥5 concrete places (logo, hero, section index, dividers, footer).

---

## 8. Component Principles

- **Buttons:** primary = brass fill / ink text (or ink fill on light); secondary = hairline
  + transparent; ghost = text + brass underline sweep. One primary CTA per screen.
  Keep magnetic micro-interaction, subtle.
- **Cards ("gallery cards"):** warm surface + hairline + whisper shadow; hover = surface
  tint lift + hairline → brass, 2–4px rise. No glass.
- **Services:** editorial **numbered index** (`01`–`10`), large Fraunces titles, hover
  reveals detail. Replaces the icon-chip grid.
- **Nav:** minimal; brass underline indicator; same placement every page.
- **Stats:** Fraunces numerals, tabular, label below; restrained count-up.
- **Forms:** inset surface, hairline, brass focus ring; visible labels; inline validation.
- **Footer:** minimal, the Growth Thread terminates here.

Every interactive element needs all states: default / hover / active / focus-visible /
disabled, plus data states: loading (skeleton) / empty / error.

---

## 9. Section Identity Map

| Section | Identity | Treatment |
|---|---|---|
| Hero | Bold, immersive | Editorial ink-on-ivory, Display XL, Growth Thread, one CTA |
| About | Elegant, storytelling | Asymmetric editorial columns, large serif pull-quotes |
| Services | Interactive | Numbered index 01–10, hover detail reveal |
| Portfolio | Visual | Offset gallery cards, generous whitespace |
| Testimonials | Emotional | Single large serif quote, calm pacing |
| Team | Human | Warm portraits, restrained grid-break |
| Contact | Inviting | Open editorial form, brass focus, trust line |
| Footer | Minimal | Thread resolves, hairline columns |

---

## 10. Defaults Rejected → Replacements

1. Blue gradient hero + glass command card → editorial ink-on-ivory hero + Growth Thread + single brass accent.
2. Glassmorphism + blur cards everywhere → flat gallery cards (border + surface tint + whisper shadow).
3. Icon-chip service grid → editorial numbered service index.
4. Space Grotesk display → Fraunces serif display.
5. Tech-grid / energy-sweep backgrounds → warm paper canvas + restrained ambient light only.

---

## 11. Guardrails (do NOT)

Heavy drop shadows · multiple accent colors · neon · blur overuse · pure `#000`/`#fff` ·
random floating decorative boxes · auto-playing distracting motion · template grids ·
changing any business fact in `src/data/*`.
