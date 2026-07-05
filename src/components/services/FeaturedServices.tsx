import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/servicesContent";

const featuredServices = services.filter((service) => service.featured);
const primaryService = featuredServices[0];
const supportingServices = featuredServices.slice(1);

export function FeaturedServices() {
  return (
    <section className="services-section featured-services" aria-labelledby="featured-services-title">
      <div className="services-container">
        <SectionHeader
          eyebrow="Featured services"
          title="Core growth engines, packaged as"
          highlight="premium systems."
          description="The strongest services are presented first, but every capability below comes from the company profile."
          titleId="featured-services-title"
        />
        {primaryService ? (
          <div className="featured-layout">
            <Reveal direction="scale">
              <GlassCard className="featured-primary">
                <IconWrapper>
                  <primaryService.icon aria-hidden className="size-6" />
                </IconWrapper>
                <h3>{primaryService.title}</h3>
                <p>{primaryService.description}</p>
                <ul>
                  {primaryService.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
                <Button asChild variant="secondary">
                  <a href="#service-explorer">
                    Explore service
                    <ArrowUpRight aria-hidden className="size-4" />
                  </a>
                </Button>
              </GlassCard>
            </Reveal>
            <div className="featured-support">
              {supportingServices.map((service, index) => (
                <Reveal delay={index * 0.04} direction="scale" key={service.id}>
                  <HoverCard className="featured-mini">
                    <IconWrapper>
                      <service.icon aria-hidden className="size-5" />
                    </IconWrapper>
                    <h3>{service.title}</h3>
                    <p>{service.outcome}</p>
                  </HoverCard>
                </Reveal>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
