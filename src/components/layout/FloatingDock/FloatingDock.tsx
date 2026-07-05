import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { TargetAndTransition } from "framer-motion";
import { Plus } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { FloatingDockItem } from "@/components/layout/FloatingDock/FloatingDockItem";
import type { DockItem } from "@/components/layout/FloatingDock/dockConfig";
import { activeDockItems } from "@/components/layout/FloatingDock/dockConfig";
import { trackEvent } from "@/lib/analytics";

const AUTO_COLLAPSE_MS = 650;
const REVEAL_DELAY_S = 0.6;

/**
 * Premium floating Social Action Dock. Anchored to the right edge (vertically
 * centered on desktop, bottom-right on mobile), it collapses to a single glass
 * FAB and expands upward into a staggered stack of channels. Idle breathing,
 * scroll-aware minimize, full keyboard support, and reduced-motion fallbacks.
 */
export function FloatingDock() {
  const reduce = useReducedMotion() ?? false;
  const [open, setOpen] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const collapseTimer = useRef<number | undefined>(undefined);

  const items = activeDockItems;

  const close = useCallback(() => {
    setOpen((wasOpen) => {
      if (wasOpen) trackEvent("dock_closed");
      return false;
    });
  }, []);

  const toggle = useCallback(() => {
    setOpen((current) => {
      trackEvent(current ? "dock_closed" : "dock_opened");
      return !current;
    });
  }, []);

  // Escape closes; click/focus outside closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        fabRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  // Scroll-aware: minimize while scrolling down, restore on scroll up. A single
  // passive listener + rAF guard keeps this off the main-thread hot path.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) > 6) {
          setMinimized(delta > 0 && y > 200);
          lastY = y;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => () => window.clearTimeout(collapseTimer.current), []);

  // Smart auto-collapse after a channel is activated.
  const handleActivate = useCallback((item: DockItem) => {
    trackEvent(item.analytics, { channel: item.id });
    window.clearTimeout(collapseTimer.current);
    collapseTimer.current = window.setTimeout(() => setOpen(false), AUTO_COLLAPSE_MS);
  }, []);

  const idleFloat: TargetAndTransition =
    reduce || open
      ? {}
      : { y: [0, -6, 0], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } };

  return (
    <div
      ref={containerRef}
      className="floating-dock"
      data-open={open}
      data-minimized={minimized && !open}
    >
      <motion.div
        className="dock-reveal"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.7, x: 20 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, x: 0 }}
        transition={{ delay: REVEAL_DELAY_S, type: "spring", stiffness: 260, damping: 24 }}
      >
      <div className="dock-list" role="menu" aria-label="Contact channels" aria-hidden={!open}>
        <AnimatePresence>
          {open
            ? items.map((item, index) => (
                <FloatingDockItem
                  key={item.id}
                  item={item}
                  index={index}
                  total={items.length}
                  reduce={reduce}
                  onActivate={handleActivate}
                />
              ))
            : null}
        </AnimatePresence>
      </div>

      <motion.button
        ref={fabRef}
        type="button"
        className="dock-fab"
        data-cursor="button"
        aria-label={open ? "Close contact dock" : "Open contact dock"}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={toggle}
        animate={idleFloat}
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
      >
        <motion.span
          className="dock-fab-icon"
          animate={reduce ? undefined : { rotate: open ? 135 : 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 22 }}
        >
          <Plus aria-hidden className="size-6" />
        </motion.span>
        <span className="dock-fab-glow" aria-hidden />
      </motion.button>
      </motion.div>
    </div>
  );
}
