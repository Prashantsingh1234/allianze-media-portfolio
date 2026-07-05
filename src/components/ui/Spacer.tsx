import { cn } from "@/lib/utils";

type SpacerProps = {
  size?: "sm" | "md" | "lg" | "xl";
};

export function Spacer({ size = "md" }: SpacerProps) {
  return <div aria-hidden className={cn("spacer", `spacer-${size}`)} />;
}
