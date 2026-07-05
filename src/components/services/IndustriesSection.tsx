import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { industries } from "@/data/servicesContent";

export function IndustriesSection() {
  return (
    <section className="services-section industries-section" aria-labelledby="industries-title">
      <div className="services-container">
        <SectionHeader
          eyebrow="Industries"
          title="Built for the business types"
          highlight="the profile supports."
          description="This list avoids unsupported verticals. It is based on reviews, profile positioning, and service fit already present in the source material."
          titleId="industries-title"
        />
        <div className="industry-grid">
          {industries.map((industry, index) => (
            <Reveal delay={index * 0.035} direction="scale" key={industry.name}>
              <HoverCard className="industry-card">
                <IconWrapper>
                  <industry.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{industry.name}</h3>
                <p>{industry.description}</p>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
