import { Palette, Search, Share2 } from "lucide-react";
import type { PointerEvent } from "react";
import { useEffect, useRef } from "react";

export function HeroBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const allowMotion = useRef(true);
  const frame = useRef(0);

  useEffect(() => {
    allowMotion.current = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = backgroundRef.current;
    if (!element || !allowMotion.current) {
      return;
    }

    const { clientX, clientY } = event;
    // Batch the style writes into a single frame to avoid layout thrash.
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const bounds = element.getBoundingClientRect();
      const px = (clientX - bounds.left) / bounds.width;
      const py = (clientY - bounds.top) / bounds.height;

      element.style.setProperty("--pointer-x", `${(px * 100).toFixed(2)}%`);
      element.style.setProperty("--pointer-y", `${(py * 100).toFixed(2)}%`);
      element.style.setProperty("--spot-x", `${clientX - bounds.left}px`);
      element.style.setProperty("--spot-y", `${clientY - bounds.top}px`);
      // Normalised -1…1 offset drives the layered parallax depth.
      element.style.setProperty("--par-x", (px * 2 - 1).toFixed(3));
      element.style.setProperty("--par-y", (py * 2 - 1).toFixed(3));
    });
  };

  return (
    <div
      aria-hidden
      className="hero-background"
      onPointerMove={handlePointerMove}
      ref={backgroundRef}
    >
      <div className="hero-grid" />
      <div className="hero-noise" />
      <div className="hero-energy" />
      <div className="hero-spotlight" />
      <div className="hero-depth hero-depth-far">
        <div className="floating-system floating-system-one">
          <span className="floating-system-icon">
            <Palette className="size-4" />
          </span>
          Branding
        </div>
        <div className="floating-system floating-system-three">
          <span className="floating-system-icon">
            <Search className="size-4" />
          </span>
          SEO
        </div>
      </div>
      <div className="hero-depth hero-depth-near">
        <div className="floating-system floating-system-two">
          <span className="floating-system-icon">
            <Share2 className="size-4" />
          </span>
          Social Media
        </div>
      </div>
    </div>
  );
}
