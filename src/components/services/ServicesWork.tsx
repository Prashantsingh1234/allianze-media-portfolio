import { Reveal } from "@/components/shared/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { servicesWork } from "@/data/servicesContent";

export function ServicesWork() {
  return (
    <section className="services-section services-work-section" aria-labelledby="services-work-title">
      <div className="services-container services-work-layout">
        <SectionHeader
          eyebrow="Why it works"
          title="The services work because the system is"
          highlight="practical."
          description="The profile repeatedly returns to expert guidance, transparency, innovation, execution, and business growth. Those are the operating principles behind the service experience."
          titleId="services-work-title"
        />
        <div className="services-work-grid">
          {servicesWork.map((item, index) => (
            <Reveal delay={index * 0.04} key={item.title}>
              <GlassCard className="services-work-card">
                <IconWrapper>
                  <item.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
