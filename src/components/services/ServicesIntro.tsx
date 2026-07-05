import { motion } from "framer-motion";

import { spring } from "@/animations/variants";
import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { services, servicesIntro } from "@/data/servicesContent";

export function ServicesIntro() {
  const floatingServices = services.slice(0, 6);

  return (
    <section className="services-section services-intro" aria-labelledby="services-intro-title">
      <div className="services-bg" aria-hidden>
        <span />
        <span />
      </div>
      <div className="services-container services-intro-grid">
        <Reveal className="services-intro-copy">
          <Badge>{servicesIntro.eyebrow}</Badge>
          <h1 id="services-intro-title" className="services-hero-title">
            Full-service digital marketing built to <GradientText>move business.</GradientText>
          </h1>
          <p>{servicesIntro.description}</p>
        </Reveal>

        <Reveal className="services-icon-field" direction="scale">
          {floatingServices.map((service) => (
            <motion.div
              className="floating-service"
              key={service.id}
              whileHover={{ y: -4 }}
              transition={spring.responsive}
            >
              <IconWrapper>
                <service.icon aria-hidden className="size-5" />
              </IconWrapper>
              <span>{service.shortTitle}</span>
            </motion.div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
