import { Reveal } from "@/components/shared/Reveal";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { storySteps } from "@/data/aboutContent";

export function CompanyStory() {
  return (
    <section className="about-section story-section" aria-labelledby="company-story-title">
      <div className="about-container">
        <SectionHeader
          eyebrow="Company story"
          titleId="company-story-title"
          title="From creative ambition to"
          highlight="client growth."
          description="The profile reads less like a corporate brochure and more like a team with energy: passionate, ambitious, and focused on useful digital execution."
        />
        <div className="story-timeline">
          {storySteps.map((step, index) => (
            <Reveal
              className={index % 2 === 0 ? "story-item story-item-left" : "story-item story-item-right"}
              direction={index % 2 === 0 ? "left" : "right"}
              key={step.stage}
            >
              <article className="story-card">
                <IconWrapper>
                  <step.icon aria-hidden className="size-5" />
                </IconWrapper>
                <div>
                  <p className="story-stage">{step.stage}</p>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
