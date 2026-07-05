import { Reveal } from "@/components/shared/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import type { PortfolioProject } from "@/data/portfolioContent";
import { portfolioProjects } from "@/data/portfolioContent";

type FeaturedProjectsProps = {
  onOpenProject: (project: PortfolioProject) => void;
};

export function FeaturedProjects({ onOpenProject }: FeaturedProjectsProps) {
  const featuredProjects = portfolioProjects.filter((project) => project.featured);

  return (
    <section className="portfolio-section featured-projects-section" aria-labelledby="featured-projects-title">
      <div className="portfolio-container">
        <SectionHeader
          eyebrow="Featured projects"
          title="Profile-backed work"
          highlight="signals."
          description="The PDF does not expose full project case studies, so these cards present verified proof records and keep the case-study structure ready for deeper details."
          titleId="featured-projects-title"
        />
        <div className="featured-project-grid">
          {featuredProjects.map((project, index) => (
            <Reveal delay={index * 0.05} direction="scale" key={project.id}>
              <ProjectCard featured onOpen={onOpenProject} project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
