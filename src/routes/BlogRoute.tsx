import { ArrowUpRight, BarChart3, Compass, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/shared/Reveal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { companyProfile } from "@/data/companyProfile";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildOrganizationSchema, buildSeoMeta } from "@/lib/seo/metadata";
import { routes } from "@/routes/paths";

const insightTopics = [
  {
    icon: Compass,
    title: "How to brief a growth agency before campaigns begin",
    description:
      "A practical pre-project checklist covering business goals, audience clarity, channel context, creative references, and measurement expectations.",
    label: "Strategy",
  },
  {
    icon: BarChart3,
    title: "What transparent digital marketing reporting should include",
    description:
      "A guide to the signals leadership teams should expect across ads, SEO, content, websites, and sales-focused digital campaigns.",
    label: "Performance",
  },
  {
    icon: Sparkles,
    title: "Why brand, content, and web design should move together",
    description:
      "An editorial look at turning brand systems, social media, websites, and content production into one connected customer experience.",
    label: "Creative",
  },
] as const;

const seo = buildSeoMeta({
  title: "Digital Marketing Insights | Allianze Media",
  description:
    "Read practical Allianze Media insights on digital strategy, reporting, branding, web design, SEO, ads, and content-led growth.",
  path: routes.blog,
  schema: buildOrganizationSchema(companyProfile),
});

export function BlogRoute() {
  useDocumentSeo(seo);

  return (
    <main id="main-content">
      <section className="py-fluid-xl" aria-labelledby="blog-title">
        <Container className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <Reveal>
            <Badge>Insights</Badge>
            <h1 className="text-display mt-5 max-w-4xl" id="blog-title">
              Practical marketing thinking for ambitious teams.
            </h1>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground">
              This resource hub is curated around the services Allianze Media already provides:
              branding, websites, SEO, Google Ads, content, social media, video, mobile apps, and
              growth-focused digital experiences.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-fluid-xl" aria-label="Featured insight topics">
        <Container className="grid gap-5 md:grid-cols-3">
          {insightTopics.map((topic, index) => (
            <Reveal
              className="rounded-[2rem] border border-border/70 bg-card/80 p-6 shadow-soft"
              delay={index * 0.06}
              key={topic.title}
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                  {topic.label}
                </span>
                <topic.icon aria-hidden className="size-5 text-accent" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">{topic.title}</h2>
              <p className="mt-4 leading-7 text-muted-foreground">{topic.description}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="pb-fluid-xl" aria-labelledby="blog-cta-title">
        <Container>
          <Reveal className="rounded-[2.5rem] border border-accent/25 bg-accent/10 p-8 md:p-10">
            <span className="text-label text-accent">Prefer a conversation?</span>
            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h2
                  className="max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl"
                  id="blog-cta-title"
                >
                  Turn these ideas into a growth plan for your brand.
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  Share your business goals and the team will recommend the right first step
                  across strategy, creative, web, content, or performance marketing.
                </p>
              </div>
              <Button asChild>
                <Link to={routes.contact}>
                  Request growth plan
                  <ArrowUpRight aria-hidden className="size-4" />
                </Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
