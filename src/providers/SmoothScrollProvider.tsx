import Lenis from "lenis";
import type { PropsWithChildren } from "react";
import { useEffect } from "react";

export function SmoothScrollProvider({ children }: PropsWithChildren) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (progress: number) => Math.min(1, 1.001 - Math.pow(2, -10 * progress)),
      smoothWheel: true,
    });

    let frameId = 0;

    const animate = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(animate);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return children;
}
