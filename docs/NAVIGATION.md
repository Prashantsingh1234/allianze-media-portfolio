# Navigation Architecture

The navigation is a small set of composable, route-aware components + hooks. The
site is **multi-route** (React Router), so "active section" = active **route**.

## Components
| Component | Role |
|---|---|
| `navigation/SiteHeader` | Fixed header: logo, primary `NavLink`s, search trigger, theme toggle, magnetic CTA, mobile drawer. Glass-on-scroll + height compaction. |
| `navigation/CommandPalette` | ⌘K/Ctrl+K launcher — fuzzy search over pages/services/actions. |
| `layout/SiteFooter` | Secondary navigation: brand, Company/Services/Resources columns, legal, theme toggle. |
| `layout/ScrollProgress` | Top brass reading-progress bar (`useScroll` + spring). |
| `layout/BackToTopButton` | FAB with live scroll-progress ring. |
| `ui/ThemeToggle` | Magnetic light/dark toggle (next-themes, persisted). |

## Hooks
| Hook | Purpose |
|---|---|
| `useScrollPast(px)` / `useScrollPosition` | Header solid-state + FAB/scroll-cue visibility. |
| `useBodyScrollLock(active)` | Locks background scroll for drawer + palette. |
| `useFocusTrap(ref, active, onEscape)` | Traps Tab + handles Esc inside overlays. |
| `useReturnFocus(active)` | **Restores focus to the trigger** on overlay close (WCAG 2.2). |
| `usePointerFine()` | Gates hover-only flourishes (magnetic, cursor) to fine pointers. |
| `useDocumentSeo(meta)` | Sets title/description/canonical/OG + injects one JSON-LD `@graph`. |

## Accessibility
- Landmarks: `<header>`, `<nav aria-label>`, `<main id="main-content">`, `<footer>`; skip link to `#main-content`.
- Active route: `NavLink` sets `aria-current="page"`; mobile links set it explicitly.
- Command palette: `role="dialog"` + combobox/listbox/option, `aria-activedescendant`, arrow/Home/End/Enter/Esc, focus trap + **return focus**.
- Mobile drawer: `role="dialog"` + `aria-modal`, focus trap, scroll lock, **return focus** to the hamburger.
- Visible focus rings on every interactive element; `prefers-reduced-motion` respected on all JS/CSS motion.

## Security
- Search is XSS-safe: React escapes all text; match highlighting uses string slices + `<mark>` (no `dangerouslySetInnerHTML`).
- Command actions execute only known internal routes (`navigate`) or `mailto:`/`tel:` from verified profile data — no user-supplied URLs.
- The single external link uses `rel="noopener noreferrer"` + `target="_blank"`.

## SEO
- Clean URLs (`/services`, `/portfolio`, …). Canonical + OG per route.
- Structured data per page: Organization, LocalBusiness, Service (all); ContactPage + FAQPage (contact); **BreadcrumbList** (all inner pages via `withBreadcrumb`).
- Footer mirrors primary nav (secondary crawl paths); no orphan pages; ≤3-click reachability.

## Performance
- GPU-only motion (transform/opacity/filter); header compaction + palette are overlay/fixed → **no CLS**.
- Listeners are `{ passive: true }` where possible and removed on unmount; palette + drawer effects clean up keydown/scroll-lock/focus.
- Routes are code-split (`Suspense`); animation lib is a separate chunk.

## Extending
- **Add a page:** add a route in `routes/router.tsx` + `routes/paths.ts`, add to `constants/navigation.ts` (header/footer) and to `CommandPalette` `pages`, and give the route `withBreadcrumb(...)`.
- **Add an analytics layer:** the interaction points (NavLinks, CTA, palette `run()`, theme toggle) are centralized — attach a provider-agnostic `track()` there. Not wired by default (no provider installed; a privacy/CWV decision).
