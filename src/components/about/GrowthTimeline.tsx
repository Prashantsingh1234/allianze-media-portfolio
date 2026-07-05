import { Reveal } from "@/components/shared/Reveal";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { growthTimeline } from "@/data/aboutContent";

export function GrowthTimeline() {
  return (
    <section className="about-section growth-section" aria-labelledby="growth-title">
      <div className="about-container">
        <SectionHeader
          eyebrow="Business growth timeline"
          titleId="growth-title"
          title="A growth journey built"
          highlight="stage by stage."
          description="The source profile emphasizes the agency's growth stages, so this timeline presents that journey without inventing fictional years."
        />
        <div className="growth-rail">
          {growthTimeline.map((item, index) => (
            <Reveal className="growth-item" direction={index % 2 === 0 ? "left" : "right"} key={item.stage}>
              <article>
                <span className="growth-stage">{item.stage}</span>
                <IconWrapper>
                  <item.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
