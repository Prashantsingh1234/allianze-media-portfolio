import { Award, BarChart3, Coins, Gauge, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRef } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioMetrics } from "@/data/portfolioContent";
import { useCountUp } from "@/hooks/useCountUp";
import type { CompanyStat } from "@/types/company";

const metricIcons: Record<string, LucideIcon> = {
  "Trusted by leading companies": Users,
  "Generated in sales": Coins,
  "Completed projects": Award,
  "Team members": Users,
  "Spent on ads": BarChart3,
  "Client retention": Gauge,
};

const countableStats: Record<string, { end: number; suffix: string }> = {
  "50+": { end: 50, suffix: "+" },
  "200+": { end: 200, suffix: "+" },
  "09": { end: 9, suffix: "" },
  "750K": { end: 750, suffix: "K" },
  "95%": { end: 95, suffix: "%" },
};

export function PortfolioMetrics() {
  return (
    <section className="portfolio-section portfolio-metrics-section" aria-labelledby="portfolio-metrics-title">
      <div className="portfolio-container">
        <SectionHeader
          eyebrow="Results and metrics"
          title="Verified results from"
          highlight="the profile."
          description="No invented traffic, conversion, or lead-generation figures. This section uses only the metrics available in the company profile."
          titleId="portfolio-metrics-title"
        />
        <div className="portfolio-metrics-grid">
          {portfolioMetrics.map((metric, index) => (
            <Reveal delay={index * 0.035} direction="scale" key={metric.label}>
              <MetricCard {...metric} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function MetricCard({ context, label, value }: CompanyStat) {
  const ref = useRef<HTMLDivElement>(null);
  const countable = countableStats[value];
  const animatedValue = useCountUp(ref, countable?.end ?? 0, {
    formatter: (currentValue) =>
      countable ? `${Math.round(currentValue)}${countable.suffix}` : value,
  });
  const MetricIcon = metricIcons[label] ?? BarChart3;

  return (
    <HoverCard className="portfolio-metric-card" ref={ref}>
      <div className="metric-ring" aria-hidden>
        <span />
      </div>
      <IconWrapper>
        <MetricIcon aria-hidden className="size-5" />
      </IconWrapper>
      <p className="portfolio-metric-value">{countable ? animatedValue : value}</p>
      {context ? <p className="portfolio-metric-context">{context}</p> : null}
      <h3>{label}</h3>
    </HoverCard>
  );
}
