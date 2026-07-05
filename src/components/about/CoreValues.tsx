import { motion } from "framer-motion";

import { Reveal } from "@/components/shared/Reveal";
import { HoverCard } from "@/components/ui/HoverCard";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { coreValues } from "@/data/aboutContent";

export function CoreValues() {
  return (
    <section className="about-section values-section" aria-labelledby="core-values-title">
      <div className="about-container">
        <SectionHeader
          eyebrow="Core values"
          titleId="core-values-title"
          title="The rules behind the"
          highlight="work."
          description="The PDF names values like creativity, transparency, passion, adaptability, planning, and winning together. Here they become operating principles."
        />
        <motion.div
          className="values-grid"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-90px" }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.07 } },
          }}
        >
          {coreValues.map((value) => (
            <Reveal className="h-full" direction="scale" key={value.title}>
              <HoverCard className="value-card">
                <IconWrapper>
                  <value.icon aria-hidden className="size-5" />
                </IconWrapper>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </HoverCard>
            </Reveal>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
