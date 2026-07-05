import { useEffect, useState } from "react";

/**
 * Returns true only on devices with a fine pointer (mouse/trackpad), so
 * hover-only flourishes can be skipped on touch screens.
 */
export function usePointerFine(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine)");
    const update = () => setFine(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return fine;
}
