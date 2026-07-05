import { Reveal } from "@/components/shared/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { retentionReasons } from "@/data/trustContent";

export function WhyClientsStay() {
  return (
    <section className="trust-page-section retention-section" aria-labelledby="retention-title">
      <div className="trust-page-container retention-layout">
        <SectionHeader
          eyebrow="Why clients stay"
          title="Retention comes from"
          highlight="reliability."
          description="The company profile records 95% client retention and explains why: expert support, transparent reporting, time-saving execution, and commitment to client success."
          titleId="retention-title"
        />
        <div className="retention-grid">
          {retentionReasons.map((reason, index) => (
            <Reveal delay={index * 0.035} key={reason.title}>
              <GlassCard className="retention-card">
                <div>
                  <IconWrapper>
                    <reason.icon aria-hidden className="size-5" />
                  </IconWrapper>
                  <span>{reason.metric}</span>
                </div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
