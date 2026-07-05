import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cultureValues } from "@/data/trustContent";

export function CompanyCulture() {
  return (
    <section className="trust-page-section culture-section" aria-labelledby="culture-title">
      <div className="trust-page-container">
        <SectionHeader
          eyebrow="Culture"
          title="The culture behind"
          highlight="the confidence."
          description="The PDF repeatedly points to passion, adaptability, transparency, creativity, innovation, and winning together. This section turns those values into a visual story."
          titleId="culture-title"
        />
        <div className="culture-grid">
          {cultureValues.map((value, index) => (
            <Reveal delay={index * 0.04} direction="scale" key={value.title}>
              <HoverCard className="culture-card">
                <IconWrapper>
                  <value.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
