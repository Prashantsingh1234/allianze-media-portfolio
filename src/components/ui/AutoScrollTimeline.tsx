import { useReducedMotion } from "framer-motion";
import { Children, useEffect, useRef } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode, WheelEvent as ReactWheelEvent } from "react";

import { trackEvent } from "@/lib/analytics";

export type AutoScrollTimelineProps = {
  children: ReactNode;
  /** Travel speed in pixels per second. */
  speed?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  ariaLabel?: string;
  analyticsId?: string;
};

/**
 * AutoScrollTimeline — a reusable, GPU-accelerated infinite marquee.
 *
 * The dataset is rendered twice; a single `requestAnimationFrame` loop advances
 * a `translate3d` offset and wraps at exactly one copy's width (measured from
 * the duplicate's offsetLeft, so the loop is truly seamless — no jump). Speed
 * eases toward zero on hover/drag and back on leave, so pause/resume is smooth
 * and continues from the exact position. Pointer + touch drag and horizontal
 * wheel are supported; vertical wheel falls through to the page.
 *
 * Reduced-motion users get a static, manually-scrollable strip (no auto-motion).
 * Fully data-driven via props — no per-usage logic.
 */
export function AutoScrollTimeline({
  ariaLabel = "Auto-scrolling timeline",
  analyticsId,
  children,
  direction = "left",
  pauseOnHover = true,
  speed = 40,
}: AutoScrollTimelineProps) {
  const reduce = useReducedMotion();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  const offset = useRef(0);
  const velocity = useRef(0);
  const paused = useRef(false);
  const dragging = useRef(false);
  const dragDelta = useRef(0);
  const lastPointerX = useRef(0);
  const gestureLogged = useRef(false);

  const items = Children.toArray(children);

  useEffect(() => {
    if (reduce) return;
    const track = trackRef.current;
    if (!track) return;

    let half = 0;
    const measure = () => {
      const slots = track.children;
      const midpoint = slots.length / 2;
      // offsetLeft of the first duplicated slot == one copy's exact width
      // (slots + gaps), which is the seamless wrap distance.
      half = midpoint > 0 ? (slots[midpoint] as HTMLElement).offsetLeft : track.scrollWidth / 2;
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(track);

    const dir = direction === "right" ? 1 : -1;
    const perMs = speed / 1000;
    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const target = paused.current || dragging.current ? 0 : perMs;
      velocity.current += (target - velocity.current) * 0.08; // ease in/out of motion
      offset.current += velocity.current * dt * dir + dragDelta.current;
      dragDelta.current = 0;
      if (half > 0) {
        offset.current %= half;
        if (offset.current > 0) offset.current -= half;
      }
      track.style.transform = `translate3d(${offset.current}px, 0, 0)`;
      if (progressRef.current && half > 0) {
        progressRef.current.style.transform = `scaleX(${Math.abs(offset.current) / half})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [reduce, speed, direction]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || !analyticsId) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            trackEvent("timeline_viewed", { id: analyticsId });
            io.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [analyticsId]);

  const handleEnter = () => {
    if (!pauseOnHover) return;
    paused.current = true;
    trackEvent("timeline_paused", { id: analyticsId });
  };
  const handleLeave = () => {
    dragging.current = false;
    if (!pauseOnHover) return;
    paused.current = false;
    trackEvent("timeline_resumed", { id: analyticsId });
  };
  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    gestureLogged.current = false;
    lastPointerX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    const dx = event.clientX - lastPointerX.current;
    lastPointerX.current = event.clientX;
    dragDelta.current += dx;
    if (Math.abs(dx) > 2 && !gestureLogged.current) {
      gestureLogged.current = true;
      trackEvent("timeline_drag", { id: analyticsId });
    }
  };
  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragging.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };
  const handleWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      dragDelta.current -= event.deltaX;
    }
  };

  if (reduce) {
    return (
      <div className="timeline-viewport timeline-viewport-manual" role="group" aria-label={ariaLabel} tabIndex={0}>
        <div className="timeline-track" ref={trackRef}>
          {items.map((child, index) => (
            <div className="timeline-slot" key={`m-${index}`}>
              {child}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="timeline-wrapper">
      <div
        ref={viewportRef}
        className="timeline-viewport"
        role="group"
        aria-label={ariaLabel}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        <div className="timeline-track" ref={trackRef}>
          {items.map((child, index) => (
            <div className="timeline-slot" key={`a-${index}`}>
              {child}
            </div>
          ))}
          {items.map((child, index) => (
            <div className="timeline-slot" key={`b-${index}`} aria-hidden>
              {child}
            </div>
          ))}
        </div>
      </div>
      <div className="timeline-progress" aria-hidden>
        <span className="timeline-progress-bar" ref={progressRef} />
      </div>
    </div>
  );
}
