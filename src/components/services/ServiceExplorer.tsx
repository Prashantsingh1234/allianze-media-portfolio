import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { companyProfile } from "@/data/companyProfile";
import { services } from "@/data/servicesContent";

export function ServiceExplorer() {
  const [searchParams] = useSearchParams();
  const [activeServiceId, setActiveServiceId] = useState(services[0]?.id ?? "");
  const activeService = useMemo(
    () => services.find((service) => service.id === activeServiceId) ?? services[0],
    [activeServiceId],
  );

  // Deep-link support: `/services?service=seo` pre-selects that tab so the
  // command palette can open a specific capability directly.
  useEffect(() => {
    const requested = searchParams.get("service");
    if (requested && services.some((service) => service.id === requested)) {
      setActiveServiceId(requested);
    }
  }, [searchParams]);

  if (!activeService) {
    return null;
  }

  return (
    <section
      id="service-explorer"
      className="services-section service-explorer-section"
      aria-labelledby="service-explorer-title"
    >
      <div className="services-container">
        <SectionHeader
          eyebrow="Interactive explorer"
          title="Choose a service and see"
          highlight="how it works."
          description="No page reloads. Select a capability to understand the business value, process, deliverables, ideal clients, and related services."
          titleId="service-explorer-title"
        />
        <div className="service-explorer">
          <Reveal className="service-tabs" direction="left">
            <div role="tablist" aria-label="Services">
              {services.map((service) => (
                <button
                  aria-controls={`panel-${service.id}`}
                  aria-selected={activeService.id === service.id}
                  className="service-tab"
                  id={`tab-${service.id}`}
                  key={service.id}
                  onClick={() => setActiveServiceId(service.id)}
                  role="tab"
                  type="button"
                >
                  <service.icon aria-hidden className="size-4" />
                  <span>{service.shortTitle}</span>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right">
            <GlassCard className="service-detail">
              <AnimatePresence mode="wait">
                <motion.article
                  aria-labelledby={`tab-${activeService.id}`}
                  id={`panel-${activeService.id}`}
                  key={activeService.id}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <IconWrapper>
                    <activeService.icon aria-hidden className="size-5" />
                  </IconWrapper>
                  <h3>{activeService.title}</h3>
                  <p>{activeService.overview}</p>
                  <div className="service-detail-grid">
                    <DetailBlock title="Business value" items={[activeService.businessValue]} />
                    <DetailBlock title="Process" items={activeService.process} />
                    <DetailBlock title="Deliverables" items={activeService.deliverables} />
                    <DetailBlock title="Ideal clients" items={activeService.idealClients} />
                    <DetailBlock title="Expected outcome" items={[activeService.outcome]} />
                    <DetailBlock title="Related services" items={activeService.related} />
                  </div>
                  <Button asChild>
                    <a href={`mailto:${companyProfile.contact.email}`}>
                      Ask about {activeService.shortTitle}
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </Button>
                </motion.article>
              </AnimatePresence>
            </GlassCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function DetailBlock({ items, title }: { title: string; items: string[] }) {
  return (
    <div className="service-detail-block">
      <h4>{title}</h4>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
