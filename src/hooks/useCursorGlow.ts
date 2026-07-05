import { useEffect } from "react";

/**
 * CursorLight provider. A single passive, rAF-throttled `pointermove` listener
 * writes the pointer's position (as `--mx`/`--my` percentages) onto whatever
 * `.glass-card` sits under the cursor, driving the `.glass-card::before` radial
 * spotlight. One global handler — no per-card React state — keeps every glass
 * surface's cursor-follow glow cohesive with `HoverCard`, at 60fps.
 *
 * Fine-pointer only: touch devices have no hover, so we never bind there.
 */
export function useCursorGlow(): void {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    let latest: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      const event = latest;
      if (!event) return;
      const card = (event.target as HTMLElement | null)?.closest<HTMLElement>(".glass-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      card.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
    };

    const onMove = (event: PointerEvent) => {
      latest = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
