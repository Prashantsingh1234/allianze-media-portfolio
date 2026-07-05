import { motion } from "framer-motion";
import type { ComponentPropsWithoutRef } from "react";

import { ease } from "@/animations/variants";
import { cn } from "@/lib/utils";

type RevealProps = ComponentPropsWithoutRef<typeof motion.div> & {
  direction?: "up" | "left" | "right" | "scale";
  delay?: number;
};

const offsets = {
  up: { x: 0, y: 24, scale: 1 },
  left: { x: -28, y: 0, scale: 1 },
  right: { x: 28, y: 0, scale: 1 },
  scale: { x: 0, y: 18, scale: 0.96 },
};

export function Reveal({ children, className, delay = 0, direction = "up", ...props }: RevealProps) {
  const offset = offsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-90px" }}
      transition={{ duration: 0.62, delay, ease: ease.premium }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
