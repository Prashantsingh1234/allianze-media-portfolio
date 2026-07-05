import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ComponentPropsWithoutRef, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { forwardRef } from "react";

import { spring } from "@/animations/variants";
import { usePointerFine } from "@/hooks/usePointerFine";
import { cn } from "@/lib/utils";

type HoverCardProps = ComponentPropsWithoutRef<typeof motion.div>;

const MAX_TILT = 5; // degrees — subtle, keeps content readable

/**
 * Premium card with a gentle pointer-tracked 3D tilt plus lift. The tilt is
 * capped at ±5° and springs back on leave; it is disabled entirely on touch
 * devices and for reduced-motion users (they still get the flat lift).
 */
export const HoverCard = forwardRef<HTMLDivElement, HoverCardProps>(function HoverCard(
  { children, className, onPointerMove, onPointerLeave, ...props },
  ref,
) {
  const reduce = useReducedMotion();
  const fine = usePointerFine();
  const enableTilt = fine && !reduce;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, spring.tilt);
  const springY = useSpring(rotateY, spring.tilt);

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (!enableTilt) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - bounds.left) / bounds.width - 0.5;
    const py = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(-py * MAX_TILT);
    rotateY.set(px * MAX_TILT);
    // Drive the cursor-follow light sheen (behind content, purely decorative).
    event.currentTarget.style.setProperty("--mx", `${(px + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--my", `${(py + 0.5) * 100}%`);
  };

  const handleLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      whileHover={reduce ? undefined : { y: -6 }}
      transition={spring.responsive}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        enableTilt
          ? { rotateX: springX, rotateY: springY, transformPerspective: 1000 }
          : undefined
      }
      className={cn("hover-card", className)}
      {...props}
    >
      <span aria-hidden className="hover-card-sheen" />
      {children as ReactNode}
    </motion.div>
  );
});
