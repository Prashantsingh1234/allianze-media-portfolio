import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";

import { easePremium } from "@/animations/variants";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
  titleId?: string;
};

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

/**
 * Section headers introduce themselves on scroll with a layered reveal:
 * eyebrow → title (blur-rise) → description, staggered. Reduced-motion users
 * get a plain fade. Used site-wide so every section opens the same way.
 */
export function SectionHeader({
  className,
  description,
  eyebrow,
  highlight,
  title,
  titleId,
}: SectionHeaderProps) {
  const reduce = useReducedMotion();
  const item: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.5 } } }
    : {
        hidden: { opacity: 0, y: 20, filter: "blur(6px)" },
        show: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 0.6, ease: easePremium },
        },
      };

  return (
    <motion.div
      className={cn("section-header", className)}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-90px" }}
    >
      <motion.div variants={item}>
        <Badge>{eyebrow}</Badge>
      </motion.div>
      <motion.h2 className="section-title" id={titleId} variants={item}>
        {title}
        {highlight ? (
          <>
            {" "}
            <GradientText>{highlight}</GradientText>
          </>
        ) : null}
      </motion.h2>
      {description ? (
        <motion.p className="section-description" variants={item}>
          {description}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
