import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { HoverCard } from "@/components/ui/HoverCard";
import type { PortfolioProject } from "@/data/portfolioContent";

type ProjectCardProps = {
  project: PortfolioProject;
  onOpen: (project: PortfolioProject) => void;
  featured?: boolean;
};

export function ProjectCard({ featured = false, onOpen, project }: ProjectCardProps) {
  return (
    <HoverCard
      className={featured ? "project-card project-card-featured" : "project-card"}
      data-cursor="view"
      data-cursor-label="View"
      data-project-id={project.id}
    >
      <div className="project-visual" role="img" aria-label={project.gallery[0]?.alt ?? project.title}>
        <span>{project.industry}</span>
      </div>
      <div className="project-card-body">
        <div className="project-meta">
          <span>{project.client}</span>
          <span>{project.year}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.services.slice(0, featured ? 4 : 3).map((service) => (
            <span key={service}>{service}</span>
          ))}
        </div>
        <Button onClick={() => onOpen(project)} type="button" variant="secondary">
          View proof record
          <ArrowUpRight aria-hidden className="size-4" />
        </Button>
      </div>
    </HoverCard>
  );
}
