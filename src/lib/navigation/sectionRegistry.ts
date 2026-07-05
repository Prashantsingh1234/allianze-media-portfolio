import { routes } from "@/routes/paths";

/**
 * A navigation target is a route plus an optional in-page anchor. Anchors are
 * the real `id`s that already exist in the DOM (section ids, or the `id` that
 * `SectionHeader` renders from its `titleId`). The `ScrollManager`
 * (`useSectionScroll`) reads `location.hash` after the route mounts and scrolls
 * to the element, respecting the sticky-header offset via the global
 * `[id] { scroll-margin-top: 6rem }` rule.
 */
export type SectionTarget = { path: string; hash?: string };

/** Build a react-router destination string (`/about#why-choose-us`). */
export function toHref(target: SectionTarget): string {
  return target.hash ? `${target.path}#${target.hash}` : target.path;
}

/**
 * Central registry of every navigable section, keyed by a stable slug. This is
 * the single source of truth the command palette maps commands onto — no
 * hard-coded paths scattered across components.
 */
export const sectionRegistry = {
  // Pages (top of route)
  home: { path: routes.home },
  about: { path: routes.about },
  services: { path: routes.services },
  portfolio: { path: routes.portfolio },
  contact: { path: routes.contact },

  // About route sections
  "about-agency": { path: routes.about, hash: "about-agency-title" },
  "company-story": { path: routes.about, hash: "company-story-title" },
  "core-values": { path: routes.about, hash: "core-values-title" },
  "why-choose-us": { path: routes.about, hash: "why-choose-us" },
  "agency-process": { path: routes.about, hash: "process-title" },
  achievements: { path: routes.about, hash: "achievement-title" },
  growth: { path: routes.about, hash: "growth-title" },

  // Services route sections
  "services-intro": { path: routes.services, hash: "services-intro-title" },
  "featured-services": { path: routes.services, hash: "featured-services-title" },
  "service-cards": { path: routes.services, hash: "service-cards-title" },
  "service-explorer": { path: routes.services, hash: "service-explorer" },
  "service-process": { path: routes.services, hash: "service-process-title" },
  industries: { path: routes.services, hash: "industries-title" },
  "services-work": { path: routes.services, hash: "services-work-title" },

  // Portfolio route sections
  "featured-projects": { path: routes.portfolio, hash: "featured-projects-title" },
  "portfolio-grid": { path: routes.portfolio, hash: "portfolio-grid-title" },
  "portfolio-metrics": { path: routes.portfolio, hash: "portfolio-metrics-title" },
  "portfolio-industries": { path: routes.portfolio, hash: "portfolio-industries-title" },
  technology: { path: routes.portfolio, hash: "portfolio-tech-title" },
  "portfolio-process": { path: routes.portfolio, hash: "portfolio-process-title" },

  // Trust route sections (testimonials + team share the same page)
  "google-reviews": { path: routes.testimonials, hash: "google-reviews-title" },
  testimonials: { path: routes.testimonials, hash: "testimonial-carousel-title" },
  "client-logos": { path: routes.testimonials, hash: "client-logos-title" },
  team: { path: routes.team, hash: "meet-team-title" },
  culture: { path: routes.testimonials, hash: "culture-title" },

  // Contact route sections
  "contact-hero": { path: routes.contact, hash: "contact-hero-title" },
  "contact-methods": { path: routes.contact, hash: "contact-methods-title" },
  office: { path: routes.contact, hash: "office-title" },
  faq: { path: routes.contact, hash: "faq-title" },
  newsletter: { path: routes.contact, hash: "newsletter-title" },
} satisfies Record<string, SectionTarget>;

export type SectionKey = keyof typeof sectionRegistry;

/** Deep-link into the interactive Services explorer with a tab pre-selected. */
export function serviceHref(serviceId: string): string {
  return `${routes.services}?service=${serviceId}#service-explorer`;
}

/** Deep-link into the Portfolio grid and auto-open a project's case record. */
export function projectHref(projectId: string): string {
  return `${routes.portfolio}?project=${projectId}`;
}
