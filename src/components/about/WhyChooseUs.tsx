import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { Reveal } from "@/components/shared/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whyChooseUs } from "@/data/aboutContent";

export function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 22, mass: 0.25 });

  // Highlight the card crossing the vertical centre of the viewport. A single
  // IntersectionObserver watching a thin centre band means at most one active
  // card and no scroll-event spam.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number((entry.target as HTMLElement).dataset.index);
            setActive(index);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    for (const el of cardRefs.current) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const total = whyChooseUs.length;

  return (
    <section
      id="why-choose-us"
      className="about-section why-section"
      aria-labelledby="why-title"
      ref={sectionRef}
    >
      <div className="about-container why-layout">
        <div className="why-sticky">
          <SectionHeader
            eyebrow="Why choose us"
            titleId="why-title"
            title="Trust is built through"
            highlight="how the work feels."
            description="The profile's strongest reasons are practical: expert guidance, transparent communication, digital presence, innovative thinking, efficient delivery, and measurable growth."
          />
          <div className="why-progress-meta" aria-hidden>
            <span className="why-progress-num">{String(active + 1).padStart(2, "0")}</span>
            <span className="why-progress-total">/ {String(total).padStart(2, "0")}</span>
          </div>
          <div
            className="why-progress"
            role="progressbar"
            aria-label="Reasons viewed"
            aria-valuemin={1}
            aria-valuemax={total}
            aria-valuenow={active + 1}
          >
            <motion.span style={{ scaleX }} />
          </div>
        </div>
        <div className="why-cards">
          {whyChooseUs.map((reason, index) => (
            <Reveal key={reason.title} delay={index * 0.03}>
              <div
                className={index === active ? "why-card-wrap why-card-active" : "why-card-wrap"}
                data-index={index}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
              >
                <GlassCard className="why-card">
                  <span className="why-index">{String(index + 1).padStart(2, "0")}</span>
                  <IconWrapper>
                    <reason.icon aria-hidden className="size-5" />
                  </IconWrapper>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </GlassCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
