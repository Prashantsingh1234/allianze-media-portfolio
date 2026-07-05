import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Ambient atmosphere for the whole site:
 *  - a very subtle brass mesh-gradient layer that drifts slowly (behind content)
 *  - a soft radial "cursor light" that warms the area near the pointer
 *  - a global film-grain overlay that removes flatness
 *
 * All layers are decorative (aria-hidden), pointer-events:none and GPU-only.
 * The drifting mesh + cursor light only run on fine pointers with motion enabled;
 * the static grain stays for everyone. Nothing sits above readable content.
 */
export function AtmosphereLayer() {
  const [glow, setGlow] = useState(false);
  const reduce = useReducedMotion();

  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const lx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.7 });
  const ly = useSpring(y, { stiffness: 60, damping: 20, mass: 0.7 });

  // The shared mesh slowly migrates + scales as the page scrolls, so the
  // ambient light evolves continuously instead of resetting per section.
  const { scrollYProgress } = useScroll();
  const meshY = useTransform(scrollYProgress, [0, 1], ["0%", "-7%"]);
  const meshScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const meshStyle = reduce ? undefined : { y: meshY, scale: meshScale };

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) {
      return undefined;
    }
    setGlow(true);
    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  return (
    <>
      <div aria-hidden className="atmosphere">
        <motion.div className="atmosphere-shift" style={meshStyle}>
          <div className="atmosphere-mesh" />
        </motion.div>
        {glow ? <motion.div className="cursor-light" style={{ x: lx, y: ly }} /> : null}
      </div>
      <div aria-hidden className="grain-overlay" />
    </>
  );
}
