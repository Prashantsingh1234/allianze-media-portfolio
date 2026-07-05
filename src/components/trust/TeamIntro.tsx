import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";

export function TeamIntro() {
  return (
    <section className="trust-page-section team-intro-section" aria-labelledby="team-intro-title">
      <div className="trust-page-container team-intro-grid">
        <Reveal>
          <Badge>Team</Badge>
          <h2 id="team-intro-title">
            The profile calls the team the agency's <GradientText>primary force.</GradientText>
          </h2>
        </Reveal>
        <Reveal direction="right">
          <p>
            Allianze Media brings together copywriting, marketing, content, photography, animation,
            development, social media, Google Ads, graphic design, and production skills. The team
            philosophy is simple: connect performance with inspiration and win together.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
