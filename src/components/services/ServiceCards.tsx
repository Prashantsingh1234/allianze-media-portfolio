import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/servicesContent";

export function ServiceCards() {
  return (
    <section className="services-section service-cards-section" aria-labelledby="service-cards-title">
      <div className="services-container">
        <SectionHeader
          eyebrow="Service catalogue"
          title="Every capability gets its"
          highlight="own role."
          description="Each card turns a PDF service into a clear product: what it does, what it improves, and where it can lead."
          titleId="service-cards-title"
        />
        <div className="service-card-grid">
          {services.map((service, index) => (
            <Reveal delay={index * 0.025} direction="scale" key={service.id}>
              <HoverCard className="service-card">
                <IconWrapper>
                  <service.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-benefits">
                  {service.benefits.map((benefit) => (
                    <span key={benefit}>{benefit}</span>
                  ))}
                </div>
                <div className="service-tech">
                  <strong>Used for</strong>
                  <span>{service.technologies.join(" / ")}</span>
                </div>
                <p className="service-outcome">{service.outcome}</p>
                <Button asChild variant="ghost">
                  <a href="#service-explorer">
                    Details
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </Button>
              </HoverCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
