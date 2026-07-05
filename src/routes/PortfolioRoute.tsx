import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { CaseStudyDrawer } from "@/components/portfolio/CaseStudyDrawer";
import { FeaturedProjects } from "@/components/portfolio/FeaturedProjects";
import { PortfolioCta } from "@/components/portfolio/PortfolioCta";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { PortfolioIndustries } from "@/components/portfolio/PortfolioIndustries";
import { PortfolioIntro } from "@/components/portfolio/PortfolioIntro";
import { PortfolioMetrics } from "@/components/portfolio/PortfolioMetrics";
import { PortfolioProcess } from "@/components/portfolio/PortfolioProcess";
import { TechnologyStack } from "@/components/portfolio/TechnologyStack";
import { companyProfile } from "@/data/companyProfile";
import type { PortfolioProject } from "@/data/portfolioContent";
import { portfolioProjects } from "@/data/portfolioContent";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildOrganizationSchema, buildSeoMeta, withBreadcrumb } from "@/lib/seo/metadata";

export function PortfolioRoute() {
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const reduce = useReducedMotion();

  // Deep-link support: `/portfolio?project=<id>` scrolls the matching card into
  // view, flashes it, and opens its case record. The param is then cleared so
  // the same project can be re-opened later from the command palette.
  useEffect(() => {
    const projectId = searchParams.get("project");
    if (!projectId) return;
    const project = portfolioProjects.find((entry) => entry.id === projectId);
    if (!project) return;

    setSelectedProject(project);
    let frame = 0;
    let attempts = 0;
    const focusCard = () => {
      const card = document.querySelector<HTMLElement>(`[data-project-id="${projectId}"]`);
      if (card) {
        card.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        card.classList.add("section-flash");
        window.setTimeout(() => card.classList.remove("section-flash"), 1500);
        return;
      }
      if (attempts++ < 60) frame = requestAnimationFrame(focusCard);
    };
    frame = requestAnimationFrame(focusCard);

    setSearchParams(
      (prev) => {
        prev.delete("project");
        return prev;
      },
      { replace: true },
    );

    return () => cancelAnimationFrame(frame);
  }, [searchParams, setSearchParams, reduce]);

  useDocumentSeo(
    buildSeoMeta({
      title: "Portfolio | Allianze Media Results and Work Proof",
      description:
        "Explore Allianze Media portfolio proof, profile-backed project records, verified metrics, industries, technology categories, and case study architecture.",
      path: "/portfolio",
      schema: withBreadcrumb(buildOrganizationSchema(companyProfile), [
        { name: "Home", path: "/" },
        { name: "Portfolio", path: "/portfolio" },
      ]),
    }),
  );

  return (
    <main id="main-content" className="portfolio-page">
      <PortfolioIntro />
      <FeaturedProjects onOpenProject={setSelectedProject} />
      <PortfolioGrid onOpenProject={setSelectedProject} />
      <PortfolioMetrics />
      <PortfolioIndustries />
      <TechnologyStack />
      <PortfolioProcess />
      <PortfolioCta />
      <CaseStudyDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </main>
  );
}
