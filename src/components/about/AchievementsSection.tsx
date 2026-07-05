import { Award, BarChart3, Coins, Gauge, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useRef } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { achievementStats } from "@/data/aboutContent";
import { useCountUp } from "@/hooks/useCountUp";
import type { CompanyStat } from "@/types/company";

const statIcons: Record<string, LucideIcon> = {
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

function AchievementCard({ context, label, value }: CompanyStat) {
  const ref = useRef<HTMLDivElement>(null);
  const countable = countableStats[value];
  const animatedValue = useCountUp(ref, countable?.end ?? 0, {
    formatter: (currentValue) =>
      countable ? `${Math.round(currentValue)}${countable.suffix}` : value,
  });
  const StatIcon = statIcons[label] ?? BarChart3;

  return (
    <HoverCard className="achievement-card" ref={ref}>
      <IconWrapper>
        <StatIcon aria-hidden className="size-5" />
      </IconWrapper>
      <p className="achievement-value">{countable ? animatedValue : value}</p>
      {context ? <p className="achievement-context">{context}</p> : null}
      <h3>{label}</h3>
    </HoverCard>
  );
}

export function AchievementsSection() {
  return (
    <section className="about-section achievement-section" aria-labelledby="achievement-title">
      <div className="about-container">
        <SectionHeader
          eyebrow="Statistics and achievements"
          titleId="achievement-title"
          title="Proof points pulled from"
          highlight="the profile."
          description="No inflated claims, no invented trophies. These are the numbers the company profile makes available for the website."
        />
        <div className="achievement-grid">
          {achievementStats.map((stat) => (
            <Reveal direction="scale" key={stat.label}>
              <AchievementCard {...stat} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
