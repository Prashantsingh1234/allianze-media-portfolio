import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { GradientText } from "@/components/ui/GradientText";
import { portfolioIntro, portfolioProof } from "@/data/portfolioContent";

export function PortfolioIntro() {
  return (
    <section className="portfolio-section portfolio-intro" aria-labelledby="portfolio-intro-title">
      <div className="portfolio-bg" aria-hidden>
        <span />
        <span />
      </div>
      <div className="portfolio-container portfolio-intro-grid">
        <Reveal className="portfolio-intro-copy">
          <Badge>{portfolioIntro.eyebrow}</Badge>
          <h1 id="portfolio-intro-title">
            Work proof that respects the source and still feels <GradientText>premium.</GradientText>
          </h1>
          <p>{portfolioIntro.description}</p>
        </Reveal>
        <div className="portfolio-proof-stack">
          {portfolioProof.map((proof, index) => (
            <Reveal delay={index * 0.05} direction="scale" key={proof.title}>
              <article>
                <proof.icon aria-hidden className="size-5" />
                <h2>{proof.title}</h2>
                <p>{proof.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
