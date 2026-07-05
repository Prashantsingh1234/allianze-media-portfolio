import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 24, mass: 0.25 });

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-progress h-1 w-full origin-left bg-gradient-action"
      style={{ scaleX }}
    />
  );
}
