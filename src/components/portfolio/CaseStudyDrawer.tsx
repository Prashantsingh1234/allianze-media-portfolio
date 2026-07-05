import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCallback, useRef } from "react";

import { Button } from "@/components/ui/Button";
import { IconWrapper } from "@/components/ui/IconWrapper";
import type { PortfolioProject } from "@/data/portfolioContent";
import { companyProfile } from "@/data/companyProfile";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/hooks/useFocusTrap";

type CaseStudyDrawerProps = {
  project: PortfolioProject | null;
  onClose: () => void;
};

export function CaseStudyDrawer({ onClose, project }: CaseStudyDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const handleClose = useCallback(() => onClose(), [onClose]);

  useBodyScrollLock(Boolean(project));
  useFocusTrap(drawerRef, Boolean(project), handleClose);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="case-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <motion.div
            aria-labelledby="case-drawer-title"
            aria-modal="true"
            className="case-drawer"
            initial={{ opacity: 0, x: 32, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 32, scale: 0.98 }}
            ref={drawerRef}
            role="dialog"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="case-drawer-header">
              <div>
                <p className="text-label text-accent">{project.industry}</p>
                <h2 id="case-drawer-title">{project.title}</h2>
              </div>
              <Button aria-label="Close case study drawer" onClick={onClose} size="icon" type="button" variant="ghost">
                <X aria-hidden className="size-5" />
              </Button>
            </div>

            <p className="case-source">{project.sourceNote}</p>

            <div className="case-gallery" aria-label="Project visual summary">
              {project.gallery.map((item) => (
                <div className="case-gallery-item" key={item.label} role="img" aria-label={item.alt}>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>

            <div className="case-detail-grid">
              <CaseBlock title="Project overview" items={[project.description]} />
              <CaseBlock title="Client challenge" items={[project.challenge]} />
              <CaseBlock title="Agency solution" items={[project.solution]} />
              <CaseBlock title="Business outcome" items={[project.outcome]} />
              <CaseBlock title="Services used" items={project.services} />
              <CaseBlock title="Technology used" items={project.technologies} />
            </div>

            {project.testimonial ? (
              <blockquote className="case-testimonial">
                <IconWrapper>
                  <span aria-hidden>5.0</span>
                </IconWrapper>
                <p>{project.testimonial.quote}</p>
                <footer>
                  {project.testimonial.name}
                  {project.testimonial.role ? <span>{project.testimonial.role}</span> : null}
                </footer>
              </blockquote>
            ) : null}

            <Button asChild>
              <a href={`mailto:${companyProfile.contact.email}`}>Discuss a similar project</a>
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CaseBlock({ items, title }: { title: string; items: string[] }) {
  return (
    <section className="case-block">
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
