import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const RING_SIZE = 40;
const DOT_SIZE = 6;

/**
 * Premium difference-blend cursor: an instant dot plus a spring-lerped ring that
 * inverts whatever sits beneath it (so it stays visible on any surface) and
 * scales up over interactive elements.
 *
 * Purely decorative (aria-hidden); only mounts on fine pointers with motion
 * enabled, so keyboard, touch and reduced-motion users keep the native cursor.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [view, setView] = useState(false);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 380, damping: 32, mass: 0.4 });
  const ringY = useSpring(dotY, { stiffness: 380, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (finePointer && !reduced) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    document.documentElement.classList.add("has-custom-cursor");

    const resolveTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        return null;
      }
      return target.closest<HTMLElement>(
        "a, button, [role='button'], [role='tab'], input, textarea, select, [data-cursor]",
      );
    };

    const handleMove = (event: PointerEvent) => {
      dotX.set(event.clientX);
      dotY.set(event.clientY);
      setVisible(true);
    };

    const handleOver = (event: PointerEvent) => {
      const el = resolveTarget(event.target);
      if (!el) {
        setInteractive(false);
        setView(false);
        return;
      }
      const tag = el.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") {
        setInteractive(false);
        setView(false);
        return;
      }
      setInteractive(true);
      setView(el.getAttribute("data-cursor") === "view");
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerover", handleOver, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("pointerenter", handleEnter);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("pointerenter", handleEnter);
    };
  }, [dotX, dotY, enabled]);

  if (!enabled) {
    return null;
  }

  const ringScale = pressed ? 0.8 : view ? 2.6 : interactive ? 2 : 1;

  return (
    <div aria-hidden className="cursor-root" data-visible={visible}>
      <motion.div
        className="cursor-ring"
        data-mode={view ? "view" : undefined}
        style={{ x: ringX, y: ringY, width: RING_SIZE, height: RING_SIZE }}
        animate={{ scale: ringScale, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22, mass: 0.4 }}
      />
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY, width: DOT_SIZE, height: DOT_SIZE }}
        animate={{ opacity: visible && !interactive ? 1 : 0 }}
        transition={{ duration: 0.18 }}
      />
    </div>
  );
}
