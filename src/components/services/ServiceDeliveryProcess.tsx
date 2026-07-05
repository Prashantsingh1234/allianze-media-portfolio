import { AutoScrollTimeline } from "@/components/ui/AutoScrollTimeline";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { serviceProcess } from "@/data/servicesContent";

export function ServiceDeliveryProcess() {
  return (
    <section className="services-section service-process-section" aria-labelledby="service-process-title">
      <div className="services-container">
        <SectionHeader
          eyebrow="Delivery process"
          title="A service is only premium when"
          highlight="delivery is clear."
          description="The process extends the agency rhythm from the PDF: understand the why, create the work, implement, report, and improve."
          titleId="service-process-title"
        />
        <AutoScrollTimeline ariaLabel="Delivery process timeline" analyticsId="service-process" speed={34}>
          {serviceProcess.map((step) => (
            <article className="service-process-card" key={step.step}>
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
