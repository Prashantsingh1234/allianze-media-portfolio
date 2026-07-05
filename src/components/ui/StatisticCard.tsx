import { useRef } from "react";

import { HoverCard } from "@/components/ui/HoverCard";
import { useCountUp } from "@/hooks/useCountUp";

type StatisticCardProps = {
  label: string;
  value: string;
  context?: string;
};

const countableStats: Record<string, { end: number; suffix: string; prefix?: string }> = {
  "50+": { end: 50, suffix: "+" },
  "200+": { end: 200, suffix: "+" },
  "09": { end: 9, suffix: "" },
  "750K": { end: 750, suffix: "K" },
  "95%": { end: 95, suffix: "%" },
};

export function StatisticCard({ context, label, value }: StatisticCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const countable = countableStats[value];
  const displayValue = useCountUp(ref, countable?.end ?? 0, {
    formatter: (animatedValue) =>
      countable ? `${countable.prefix ?? ""}${Math.round(animatedValue)}${countable.suffix}` : value,
  });

  return (
    <HoverCard ref={ref} className="stat-card">
      <p className="stat-value">{countable ? displayValue : value}</p>
      {context ? <p className="stat-context">{context}</p> : null}
      <p className="stat-label">{label}</p>
    </HoverCard>
  );
}
