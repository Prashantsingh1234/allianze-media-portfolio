import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  sections: readonly {
    title: string;
    body: string;
  }[];
};

export function LegalPage({ description, eyebrow, sections, title }: LegalPageProps) {
  return (
    <main className="legal-page" id="main-content" aria-labelledby="legal-title">
      <Reveal className="legal-hero">
        <Badge>{eyebrow}</Badge>
        <h1 className="text-display" id="legal-title">
          {title}
        </h1>
        <p>{description}</p>
      </Reveal>

      <div className="legal-content">
        {sections.map((section, index) => (
          <Reveal className="legal-section" delay={index * 0.04} key={section.title}>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
