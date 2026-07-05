import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { companyProfile } from "@/data/companyProfile";
import { routes } from "@/routes/paths";

export function ServicesCta() {
  return (
    <section className="services-section services-cta-section" aria-labelledby="services-cta-title">
      <div className="services-container">
        <Reveal className="services-cta-card" direction="scale">
          <div className="services-cta-particles" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <p className="text-label text-accent">Ready when you are</p>
          <h2 id="services-cta-title">
            Choose the services your business needs, then let the team turn them into
            <GradientText> momentum.</GradientText>
          </h2>
          <p>
            Whether the starting point is brand clarity, a stronger website, better search visibility,
            paid campaigns, content, or media production, the next step is a focused conversation.
          </p>
          <div className="services-cta-actions">
            <Button asChild>
              <a href={`mailto:${companyProfile.contact.email}`}>
                Book a Growth Call
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={routes.portfolio}>View Portfolio</a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
