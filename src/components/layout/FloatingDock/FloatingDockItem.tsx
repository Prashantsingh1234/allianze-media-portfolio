import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

import type { DockItem } from "@/components/layout/FloatingDock/dockConfig";

type FloatingDockItemProps = {
  item: DockItem & { href: string };
  index: number;
  total: number;
  reduce: boolean;
  onActivate: (item: DockItem) => void;
};

/**
 * A single dock channel: a glass icon button with a left-anchored tooltip.
 * Enter/staggered from the FAB; exits bottom-to-top. Hover/press physics are
 * GPU-only (transform + opacity) to stay at 60fps.
 */
export function FloatingDockItem({ index, item, onActivate, reduce, total }: FloatingDockItemProps) {
  const Icon = item.icon;

  const variants: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.15 } },
        exit: { opacity: 0, transition: { duration: 0.12 } },
      }
    : {
        hidden: { opacity: 0, y: 14, scale: 0.5, filter: "blur(4px)" },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: { delay: index * 0.06, type: "spring", stiffness: 460, damping: 24, mass: 0.6 },
        },
        exit: {
          opacity: 0,
          y: 12,
          scale: 0.5,
          filter: "blur(4px)",
          // Reverse the stagger so items vanish bottom-to-top.
          transition: { delay: (total - 1 - index) * 0.035, duration: 0.18 },
        },
      };

  return (
    <motion.a
      className="dock-item"
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      role="menuitem"
      aria-label={item.title}
      data-cursor="button"
      variants={variants}
      initial="hidden"
      animate="show"
      exit="exit"
      whileHover={reduce ? undefined : { scale: 1.12 }}
      whileTap={reduce ? undefined : { scale: 0.92 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      onClick={() => onActivate(item)}
    >
      <Icon aria-hidden className="size-5" />
      <span className="dock-tooltip" role="tooltip">
        {item.title}
      </span>
    </motion.a>
  );
}
