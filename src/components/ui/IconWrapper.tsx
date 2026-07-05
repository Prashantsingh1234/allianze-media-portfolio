import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type IconWrapperProps = ComponentPropsWithoutRef<"span">;

export function IconWrapper({ className, ...props }: IconWrapperProps) {
  return <span className={cn("icon-wrapper", className)} {...props} />;
}
