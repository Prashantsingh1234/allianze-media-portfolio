import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type GradientTextProps = ComponentPropsWithoutRef<"span">;

export function GradientText({ className, ...props }: GradientTextProps) {
  return <span className={cn("gradient-text", className)} {...props} />;
}
