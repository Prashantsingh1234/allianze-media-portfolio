import { Reveal } from "@/components/shared/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioTechnology } from "@/data/portfolioContent";

export function TechnologyStack() {
  return (
    <section className="portfolio-section portfolio-tech-section" aria-labelledby="portfolio-tech-title">
      <div className="portfolio-container">
        <SectionHeader
          eyebrow="Technology stack"
          title="Tools grouped by"
          highlight="service reality."
          description="The profile names services rather than software vendors, so this stack uses appropriate service-level tool categories instead of unsupported platform claims."
          titleId="portfolio-tech-title"
        />
        <div className="portfolio-tech-grid">
          {portfolioTechnology.map((group, index) => (
            <Reveal delay={index * 0.04} direction="scale" key={group.title}>
              <GlassCard className="portfolio-tech-card">
                <IconWrapper>
                  <group.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{group.title}</h3>
                <div className="portfolio-tech-badges">
                  {group.tools.map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
