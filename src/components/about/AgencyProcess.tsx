import { AutoScrollTimeline } from "@/components/ui/AutoScrollTimeline";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { processSteps } from "@/data/aboutContent";

export function AgencyProcess() {
  return (
    <section className="about-section process-section" aria-labelledby="process-title">
      <div className="about-container">
        <SectionHeader
          eyebrow="Agency process"
          titleId="process-title"
          title="Consult. Create. Implement."
          highlight="Grow."
          description="The PDF gives the operating rhythm. This timeline turns it into a clear path from business understanding to performance learning."
        />
        <AutoScrollTimeline ariaLabel="Agency process timeline" analyticsId="agency-process" speed={30}>
          {processSteps.map((step) => (
            <div className="process-node" key={step.step}>
              <article>
                <span className="process-step">{step.step}</span>
                <IconWrapper>
                  <step.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            </div>
          ))}
        </AutoScrollTimeline>
      </div>
    </section>
  );
}
