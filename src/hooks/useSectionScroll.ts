import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

import { logger } from "@/lib/logger";

const MAX_FRAMES = 60; // ~1s at 60fps — enough for a lazy route to mount
const FLASH_MS = 1500;

/**
 * ScrollManager. Watches the router location and, when a hash target is
 * present, scrolls to that element once it exists in the DOM (retrying across
 * frames while a lazy route mounts). Sticky-header offset comes from the global
 * `[id] { scroll-margin-top: 6rem }` rule, so `block: "start"` lands cleanly.
 *
 * - No hash + route changed → jump to top (standard scroll-restoration).
 * - Reduced-motion users get instant, non-animated scrolling.
 * - The whole section briefly flashes so the user sees where they landed.
 * - If the target is missing after retries, it logs a warning and does nothing
 *   destructive (the route still rendered at the top).
 */
export function useSectionScroll(): void {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";

    if (!hash) {
      if (previousPath.current !== pathname) {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      previousPath.current = pathname;
      return;
    }
    previousPath.current = pathname;

    const id = decodeURIComponent(hash.slice(1));
    let frame = 0;
    let attempts = 0;

    let correction = 0;
    const attempt = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior, block: "start" });
        const flashTarget = el.closest("section") ?? el;
        flashTarget.classList.add("section-flash");
        window.setTimeout(() => flashTarget.classList.remove("section-flash"), FLASH_MS);
        // Page transitions and scroll-reveal animations can shift layout just
        // after the first scroll; correct the final position once it settles.
        correction = window.setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
        }, 420);
        return;
      }
      if (attempts++ < MAX_FRAMES) {
        frame = requestAnimationFrame(attempt);
      } else {
        logger.warn(`Section scroll target "#${id}" not found after route render.`);
      }
    };

    frame = requestAnimationFrame(attempt);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(correction);
    };
  }, [pathname, hash, key]);
}
