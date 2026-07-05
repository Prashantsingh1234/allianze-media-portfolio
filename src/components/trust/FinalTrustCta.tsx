import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { companyProfile } from "@/data/companyProfile";

export function FinalTrustCta() {
  return (
    <section className="trust-page-section trust-cta-section" aria-labelledby="trust-cta-title">
      <div className="trust-page-container">
        <Reveal className="trust-cta-card" direction="scale">
          <div className="trust-cta-particles" aria-hidden>
            <span />
            <span />
            <span />
          </div>
          <p className="text-label text-accent">Final proof point</p>
          <h2 id="trust-cta-title">
            Let's build something <GradientText>amazing together.</GradientText>
          </h2>
          <p>
            The reviews, team, culture, and retention story all point to the same thing: a team that
            treats your growth like the mission.
          </p>
          <div className="trust-cta-actions">
            <Button asChild>
              <a href={`mailto:${companyProfile.contact.email}`}>
                Book Free Consultation
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href={`tel:${companyProfile.contact.phone.replace(/[^\d+]/g, "")}`}>
                Talk To Our Team
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
