import { cn } from "@/lib/utils";

type SectionGlowProps = {
  className?: string;
  /** Where the light originates within the section. */
  position?: "top" | "center" | "bottom";
};

/**
 * Reusable ambient lighting primitive — a large, soft, theme-aware brass glow
 * that sits behind content to create intentional composition (accent light
 * behind a CTA, a light beam behind statistics). Purely decorative
 * (aria-hidden), pointer-events:none, and very low opacity so it reads as
 * lighting rather than a shape. The host section must be position:relative.
 */
export function SectionGlow({ className, position = "top" }: SectionGlowProps) {
  return <div aria-hidden className={cn("section-glow", `section-glow-${position}`, className)} />;
}
