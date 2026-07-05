import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { useScrollPast } from "@/hooks/useScrollPosition";

export function ScrollCue() {
  const isHidden = useScrollPast(80);

  return (
    <motion.a
      animate={{ opacity: isHidden ? 0 : 1, y: isHidden ? 8 : 0 }}
      aria-label="Scroll to trust section"
      className="scroll-cue"
      href="#trust"
      transition={{ duration: 0.24 }}
    >
      <span className="scroll-cue-mouse">
        <span />
      </span>
      <span>Scroll</span>
      <ChevronDown aria-hidden className="size-4" />
    </motion.a>
  );
}
