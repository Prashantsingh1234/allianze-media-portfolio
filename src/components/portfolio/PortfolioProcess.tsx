import { AutoScrollTimeline } from "@/components/ui/AutoScrollTimeline";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolioProcess } from "@/data/portfolioContent";

export function PortfolioProcess() {
  return (
    <section className="portfolio-section portfolio-process-section" aria-labelledby="portfolio-process-title">
      <div className="portfolio-container">
        <SectionHeader
          eyebrow="Project workflow"
          title="How every project becomes"
          highlight="usable proof."
          description="This workflow follows the agency's consult-create-implement mindset and extends it into portfolio-ready project delivery."
          titleId="portfolio-process-title"
        />
        <AutoScrollTimeline ariaLabel="Project workflow timeline" analyticsId="portfolio-process" speed={38}>
          {portfolioProcess.map((step) => (
            <article className="portfolio-process-card" key={step.step}>
              <span>{step.step}</span>
              <IconWrapper>
                <step.icon aria-hidden className="size-5" />
              </IconWrapper>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </AutoScrollTimeline>
      </div>
    </section>
  );
}
