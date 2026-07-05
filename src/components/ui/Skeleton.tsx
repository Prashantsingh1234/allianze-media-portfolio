import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type SkeletonProps = ComponentPropsWithoutRef<"div">;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return <div className={cn("skeleton", className)} {...props} />;
}
