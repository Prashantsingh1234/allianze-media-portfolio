import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Sparkles, Target, TrendingUp } from "lucide-react";
import { useRef } from "react";

import { AnimatedHeading } from "@/components/hero/AnimatedHeading";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { ScrollCue } from "@/components/hero/ScrollCue";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { Magnetic } from "@/components/ui/Magnetic";
import { IconWrapper } from "@/components/ui/IconWrapper";
import { companyProfile } from "@/data/companyProfile";
import { fadeUp, staggerContainer } from "@/animations/variants";
import { routes } from "@/routes/paths";

const highlights = [
  { label: "Consult", icon: Target },
  { label: "Create", icon: Sparkles },
  { label: "Implement", icon: TrendingUp },
];

const heroProof = companyProfile.stats.filter((stat) =>
  ["Trusted by leading companies", "Completed projects", "Client retention"].includes(stat.label),
);

export function HeroSection() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const copyBlur = useTransform(scrollYProgress, [0, 1], ["blur(0px)", "blur(5px)"]);
  const asideY = useTransform(scrollYProgress, [0, 1], [0, -40]);

  const copyStyle = reduce ? undefined : { y: copyY, opacity: copyOpacity, filter: copyBlur };
  const asideStyle = reduce ? undefined : { y: asideY };

  return (
    <section ref={sectionRef} className="hero-section" aria-labelledby="hero-title">
      <HeroBackground />
      <Container className="relative grid min-h-screen items-center py-28 lg:py-32">
        <div className="hero-layout">
          <motion.div className="hero-copy" style={copyStyle}>
            <span aria-hidden className="hero-thread">
              <span className="hero-thread-node" />
            </span>
            <motion.div variants={staggerContainer} initial="hidden" animate="show">
              <motion.div variants={fadeUp}>
                <Badge>{companyProfile.tagline}</Badge>
              </motion.div>
              <AnimatedHeading
                before="Dubai digital marketing built to"
                highlight="grow"
                after="with intent."
              />
              <motion.p variants={fadeUp} className="hero-description">
                {companyProfile.positioning} We connect creative execution with measurable marketing
                systems so ambitious brands can move with clarity.
              </motion.p>
              <motion.div variants={fadeUp} className="hero-actions">
                <Magnetic className="magnetic-cta">
                  <Button asChild className="button-glow" data-cursor="button" data-cursor-label="Let's talk">
                    <a href={`mailto:${companyProfile.contact.email}`}>
                      Book a Growth Call
                      <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  </Button>
                </Magnetic>
                <Magnetic className="magnetic-cta" strength={0.25}>
                  <Button asChild variant="secondary" data-cursor="link">
                    <a href={routes.portfolio}>View Our Work</a>
                  </Button>
                </Magnetic>
              </motion.div>
              <motion.div variants={fadeUp} className="hero-proof-strip" aria-label="Verified agency proof">
                {heroProof.map((stat) => (
                  <span key={stat.label}>
                    <strong>{stat.value}</strong>
                    {stat.label}
                  </span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div className="hero-panel" style={asideStyle}>
            <motion.aside
              aria-label="Agency approach"
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard className="hero-command">
                <p className="text-label text-accent">How we move</p>
                <div className="mt-7 grid gap-4">
                  {highlights.map((item) => (
                    <div className="hero-highlight" key={item.label}>
                      <IconWrapper>
                        <item.icon aria-hidden className="size-5" />
                      </IconWrapper>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
                <div className="hero-services" aria-label="Core services">
                  {companyProfile.services.slice(0, 4).map((service) => (
                    <span key={service}>{service}</span>
                  ))}
                </div>
              </GlassCard>
            </motion.aside>
          </motion.div>
        </div>
        <ScrollCue />
      </Container>
    </section>
  );
}
