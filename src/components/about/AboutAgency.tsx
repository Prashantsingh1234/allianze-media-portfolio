import { ArrowUpRight, BarChart3, Code2, Megaphone, PenTool, Search, Smartphone } from "lucide-react";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { aboutIntro } from "@/data/aboutContent";
import { companyProfile } from "@/data/companyProfile";

const visualServices = [
  { label: "Branding", icon: PenTool },
  { label: "Social", icon: Megaphone },
  { label: "SEO", icon: Search },
  { label: "Web", icon: Code2 },
  { label: "Apps", icon: Smartphone },
  { label: "Ads", icon: BarChart3 },
];

export function AboutAgency() {
  return (
    <section className="about-section about-agency" aria-labelledby="about-agency-title">
      <div className="about-container about-agency-grid">
        <Reveal className="about-copy">
          <p className="text-label text-accent">{aboutIntro.eyebrow}</p>
          <h1 id="about-agency-title" className="about-heading">
            A creative marketing team with <GradientText>growth</GradientText> as the brief.
          </h1>
          <p className="about-lede">{aboutIntro.description}</p>
          <p className="about-body">{aboutIntro.supporting}</p>
          <div className="about-actions">
            <Button asChild>
              <a href={`mailto:${companyProfile.contact.email}`}>
                Talk to the team
                <ArrowUpRight aria-hidden className="size-4" />
              </a>
            </Button>
            <Button asChild variant="secondary">
              <a href="#why-choose-us">Why choose us</a>
            </Button>
          </div>
        </Reveal>

        <Reveal direction="scale" className="about-visual-wrap">
          <div className="about-orbit" aria-hidden>
            <div className="about-orbit-ring" />
            <div className="about-orbit-core">Consult Create Implement</div>
          </div>
          <GlassCard className="about-visual-card">
            <p className="text-label text-accent">Digital growth system</p>
            <div className="about-service-cloud">
              {visualServices.map((service, index) => (
                <div className="about-service-chip" key={service.label}>
                  <IconWrapper>
                    <service.icon aria-hidden className="size-5" />
                  </IconWrapper>
                  <span>{service.label}</span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                </div>
              ))}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
