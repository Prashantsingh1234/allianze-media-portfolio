import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type AnimatedLinkProps = AnchorHTMLAttributes<HTMLAnchorElement>;

export function AnimatedLink({ className, children, ...props }: AnimatedLinkProps) {
  return (
    <a className={cn("animated-link", className)} {...props}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden className="size-4" />
    </a>
  );
}
