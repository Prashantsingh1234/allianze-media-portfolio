import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GradientText } from "@/components/ui/GradientText";
import { routes } from "@/routes/paths";

export function ServicesTransition() {
  return (
    <section className="about-section services-transition" aria-labelledby="services-transition-title">
      <div className="about-container">
        <Reveal className="services-transition-card" direction="scale">
          <p className="text-label text-accent">Next: services</p>
          <h2 id="services-transition-title">
            Now that the story is clear, explore the <GradientText>services</GradientText> that make it real.
          </h2>
          <p>
            The next layer will break down the agency's capabilities across branding, social media,
            web development, SEO, ads, apps, videos, and digital media.
          </p>
          <Button asChild>
            <a href={routes.services}>
              Explore Our Services
              <ArrowUpRight aria-hidden className="size-4" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
