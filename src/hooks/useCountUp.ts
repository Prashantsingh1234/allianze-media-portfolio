import { useInView } from "framer-motion";
import type { RefObject } from "react";
import { useEffect, useMemo, useState } from "react";

type CountUpOptions = {
  duration?: number;
  formatter?: (value: number) => string;
  start?: number;
};

export function useCountUp(
  ref: RefObject<Element | null>,
  end: number,
  { duration = 1200, formatter = (value) => String(Math.round(value)), start = 0 }: CountUpOptions = {},
) {
  const isInView = useInView(ref, { once: true, margin: "240px" });
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (!isInView) {
      setValue(end);
      return undefined;
    }

    let frameId = 0;
    const startedAt = performance.now();
    setValue(start);

    const updateValue = (time: number) => {
      const progress = Math.min((time - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setValue(start + (end - start) * easedProgress);

      if (progress < 1) {
        frameId = requestAnimationFrame(updateValue);
      }
    };

    frameId = requestAnimationFrame(updateValue);

    return () => {
      cancelAnimationFrame(frameId);
    };
  }, [duration, end, isInView, start]);

  return useMemo(() => formatter(value), [formatter, value]);
}
