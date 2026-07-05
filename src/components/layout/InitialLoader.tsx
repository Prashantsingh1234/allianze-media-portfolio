import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

import { companyProfile } from "@/data/companyProfile";

export function InitialLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => setIsVisible(false), 220);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          aria-label="Loading Allianze Media"
          aria-hidden="true"
          className="loader-panel"
          exit={{ opacity: 0 }}
          initial={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          <motion.div
            animate={{ scale: 1, opacity: 1 }}
            className="loader-mark"
            exit={{ scale: 1.08, opacity: 0 }}
            initial={{ scale: 0.88, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>{companyProfile.name}</span>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
