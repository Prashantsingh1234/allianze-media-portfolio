import { useEffect, useRef } from "react";

/**
 * Returns keyboard focus to whatever element was focused before an overlay
 * (modal, drawer, command palette) opened — a WCAG 2.2 focus-management
 * requirement. Call with the overlay's `open` state; it captures the trigger on
 * open and restores focus to it on close.
 */
export function useReturnFocus(active: boolean) {
  const previous = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (active) {
      previous.current = document.activeElement as HTMLElement | null;
    } else if (previous.current) {
      previous.current.focus?.();
      previous.current = null;
    }
  }, [active]);
}
