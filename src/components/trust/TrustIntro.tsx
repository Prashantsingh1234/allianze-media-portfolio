import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { trustIntro } from "@/data/trustContent";

export function TrustIntro() {
  return (
    <section className="trust-page-section trust-intro-section" aria-labelledby="trust-intro-title">
      <div className="trust-page-bg" aria-hidden>
        <span />
        <span />
      </div>
      <div className="trust-page-container trust-intro-grid">
        <Reveal className="trust-intro-copy">
          <Badge>{trustIntro.eyebrow}</Badge>
          <h1 id="trust-intro-title">
            Other businesses already trust the team behind <GradientText>Allianze Media.</GradientText>
          </h1>
          <p>{trustIntro.description}</p>
        </Reveal>
        <Reveal className="trust-score-card" direction="scale">
          <p className="text-label text-accent">Google Reviews</p>
          <strong>5.0</strong>
          <span aria-label="5 out of 5 stars">★★★★★</span>
          <p>Profile-backed review rating, supported by named client feedback.</p>
        </Reveal>
      </div>
    </section>
  );
}
