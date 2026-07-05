import { motion } from "framer-motion";
import type { PropsWithChildren } from "react";
import { useLocation } from "react-router-dom";

import { duration, ease } from "@/animations/variants";

export function PageTransition({ children }: PropsWithChildren) {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, scale: 0.985, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.995, y: -8 }}
      transition={{ duration: duration.slow, ease: ease.premium }}
    >
      {children}
    </motion.div>
  );
}
