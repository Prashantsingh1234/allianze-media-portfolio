import { routes } from "@/routes/paths";
import type { NavItem } from "@/types/navigation";

export const primaryNavigation = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Services", href: routes.services },
  { label: "Portfolio", href: routes.portfolio },
  { label: "Testimonials", href: routes.testimonials },
  { label: "Contact", href: routes.contact },
] satisfies NavItem[];

export const footerNavigation = [
  ...primaryNavigation,
  { label: "Case Studies", href: routes.caseStudies },
  { label: "Team", href: routes.team },
  { label: "Blog", href: routes.blog },
  { label: "Privacy", href: routes.privacy },
  { label: "Terms", href: routes.terms },
] satisfies NavItem[];
