import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { usePointerFine } from "@/hooks/usePointerFine";

type MagneticProps = {
  children: ReactNode;
  /** How far the element drifts toward the pointer (0–1). */
  strength?: number;
  className?: string;
};

/**
 * Wraps an element so it subtly drifts toward the pointer and springs back on
 * leave — the classic "magnetic" CTA micro-interaction. No-op for reduced-motion
 * or coarse-pointer users (children render untouched, keeping a normal hit area).
 */
export function Magnetic({ children, className, strength = 0.35 }: MagneticProps) {
  const reduce = useReducedMotion();
  const finePointer = usePointerFine();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: 0.5 });

  if (reduce || !finePointer) {
    return <span className={className}>{children}</span>;
  }

  const handleMove = (event: ReactPointerEvent<HTMLSpanElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relX = event.clientX - (bounds.left + bounds.width / 2);
    const relY = event.clientY - (bounds.top + bounds.height / 2);
    x.set(relX * strength);
    y.set(relY * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      className={className}
      style={{ x: springX, y: springY, display: "inline-flex" }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}
