import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioIndustries } from "@/data/portfolioContent";

export function PortfolioIndustries() {
  return (
    <section className="portfolio-section portfolio-industries-section" aria-labelledby="portfolio-industries-title">
      <div className="portfolio-container">
        <SectionHeader
          eyebrow="Client industries"
          title="Industries supported by"
          highlight="source signals."
          description="The PDF does not list every vertical, so this section stays grounded in testimonials, profile positioning, and obvious service fit."
          titleId="portfolio-industries-title"
        />
        <div className="portfolio-industry-grid">
          {portfolioIndustries.map((industry, index) => (
            <Reveal delay={index * 0.035} direction="scale" key={industry.name}>
              <HoverCard className="portfolio-industry-card">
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
