import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { useScrollPast } from "@/hooks/useScrollPosition";

const RADIUS = 21;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function BackToTopButton() {
  const isVisible = useScrollPast(520);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  const dashoffset = useTransform(progress, [0, 1], [CIRCUMFERENCE, 0]);

  return (
    <Button
      aria-label="Back to top"
      className={
        isVisible
          ? "utility-fab rounded-full translate-y-0 opacity-100"
          : "utility-fab rounded-full pointer-events-none translate-y-4 opacity-0"
      }
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      size="icon"
      type="button"
      variant="secondary"
    >
      <svg aria-hidden className="utility-fab-ring" viewBox="0 0 44 44">
        <circle className="utility-fab-ring-track" cx="22" cy="22" fill="none" r={RADIUS} strokeWidth="2" />
        <motion.circle
          className="utility-fab-ring-progress"
          cx="22"
          cy="22"
          fill="none"
          r={RADIUS}
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          style={{ strokeDashoffset: dashoffset }}
          transform="rotate(-90 22 22)"
        />
      </svg>
      <ArrowUp aria-hidden className="relative size-5" />
    </Button>
  );
}
