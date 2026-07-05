import { AboutAgency } from "@/components/about/AboutAgency";
import { AchievementsSection } from "@/components/about/AchievementsSection";
import { AgencyProcess } from "@/components/about/AgencyProcess";
import { CompanyStory } from "@/components/about/CompanyStory";
import { CoreValues } from "@/components/about/CoreValues";
import { GrowthTimeline } from "@/components/about/GrowthTimeline";
import { ServicesTransition } from "@/components/about/ServicesTransition";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { companyProfile } from "@/data/companyProfile";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildOrganizationSchema, buildSeoMeta, withBreadcrumb } from "@/lib/seo/metadata";

export function AboutRoute() {
  useDocumentSeo(
    buildSeoMeta({
      title: "About Allianze Media | Dubai Digital Marketing Agency",
      description:
        "Learn how Allianze Media works, why clients choose the agency, and the values, process, and verified achievements behind its Dubai-based digital marketing team.",
      path: "/about",
      schema: withBreadcrumb(buildOrganizationSchema(companyProfile), [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    }),
  );

  return (
    <main id="main-content" className="about-page">
      <AboutAgency />
      <CompanyStory />
      <CoreValues />
      <WhyChooseUs />
      <AgencyProcess />
      <AchievementsSection />
      <GrowthTimeline />
      <ServicesTransition />
    </main>
  );
}
