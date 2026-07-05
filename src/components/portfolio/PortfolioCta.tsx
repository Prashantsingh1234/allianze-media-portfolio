import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { companyProfile } from "@/data/companyProfile";

export function PortfolioCta() {
  return (
    <section className="portfolio-section portfolio-cta-section" aria-labelledby="portfolio-cta-title">
      <div className="portfolio-container">
        <Reveal className="portfolio-cta-card" direction="scale">
          <div className="portfolio-particles" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <p className="text-label text-accent">Next proof record</p>
          <h2 id="portfolio-cta-title">
            Ready to build your <GradientText>success story?</GradientText>
          </h2>
          <p>
            Start with a focused conversation. The portfolio architecture is ready to turn verified
            strategy, creative, development, and campaign work into a full case study.
          </p>
          <div className="portfolio-cta-actions">
            <Button asChild>
              <a href={`mailto:${companyProfile.contact.email}`}>
                Start Your Growth Plan
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={`tel:${companyProfile.contact.phone.replace(/[^\d+]/g, "")}`}>
                Schedule a Consultation
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
