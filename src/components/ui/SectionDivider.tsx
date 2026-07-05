import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type SectionDividerProps = {
  className?: string;
  /** Show a small diamond accent at the centre of the line. */
  glyph?: boolean;
};

/**
 * A hairline gradient connector that draws itself in as it scrolls into view —
 * a quiet, premium transition between sections instead of a hard edge.
 */
export function SectionDivider({ className, glyph = true }: SectionDividerProps) {
  return (
    <div aria-hidden className={cn("section-divider", className)}>
      <motion.span
        className="section-divider-line"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      {glyph ? (
        <motion.span
          className="section-divider-glyph"
          initial={{ scale: 0, rotate: -45, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 45, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      ) : null}
    </div>
  );
}
