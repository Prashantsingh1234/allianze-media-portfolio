import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { PortfolioProject } from "@/data/portfolioContent";
import { portfolioFilters, portfolioProjects } from "@/data/portfolioContent";

type PortfolioGridProps = {
  onOpenProject: (project: PortfolioProject) => void;
};

export function PortfolioGrid({ onOpenProject }: PortfolioGridProps) {
  const [activeFilter, setActiveFilter] = useState("all");
  const filteredProjects = useMemo(
    () =>
      activeFilter === "all"
        ? portfolioProjects
        : portfolioProjects.filter((project) => project.services.includes(activeFilter)),
    [activeFilter],
  );

  return (
    <section className="portfolio-section portfolio-grid-section" aria-labelledby="portfolio-grid-title">
      <div className="portfolio-container">
        <SectionHeader
          eyebrow="Interactive grid"
          title="Filter the proof by"
          highlight="service."
          description="Every item is loaded from structured data. When deeper case studies are available, the same cards can expand without redesigning the page."
          titleId="portfolio-grid-title"
        />
        <Reveal className="portfolio-filters">
          <div role="tablist" aria-label="Portfolio filters">
            {portfolioFilters.map((filter) => (
              <button
                aria-selected={activeFilter === filter.value}
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                role="tab"
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>
        </Reveal>
        <motion.div layout className="portfolio-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24 }}
              >
                <ProjectCard onOpen={onOpenProject} project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
