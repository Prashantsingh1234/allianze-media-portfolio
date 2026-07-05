import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatisticCard } from "@/components/ui/StatisticCard";
import { SectionGlow } from "@/components/visual/SectionGlow";
import { companyProfile } from "@/data/companyProfile";

export function TrustBar() {
  return (
    <section id="trust" className="trust-section" aria-labelledby="trust-title">
      <SectionGlow position="center" />
      <Container className="relative z-10">
        <SectionHeader
          eyebrow="Proof from the profile"
          titleId="trust-title"
          title="Built on"
          highlight="traction"
          description="The PDF records a compact but meaningful set of growth signals: companies served, projects completed, ad spend managed, and client retention."
        />
        <Reveal delay={0.1}>
          <div className="trust-grid">
            {companyProfile.stats.map((stat) => (
              <StatisticCard key={stat.label} {...stat} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
