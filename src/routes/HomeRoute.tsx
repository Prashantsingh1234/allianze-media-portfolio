import { ClientMarquee } from "@/components/clients/ClientMarquee";
import { HeroSection } from "@/components/hero/HeroSection";
import { TrustBar } from "@/components/stats/TrustBar";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { companyProfile } from "@/data/companyProfile";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildOrganizationSchema, buildSeoMeta } from "@/lib/seo/metadata";

export function HomeRoute() {
  useDocumentSeo(
    buildSeoMeta({
      title: "Allianze Media | Digital Marketing Agency in Dubai",
      description:
        "Allianze Media helps brands grow through branding, social media, SEO, ads, web design, and digital experiences from Dubai.",
      path: "/",
      schema: buildOrganizationSchema(companyProfile),
    }),
  );

  return (
    <main id="main-content">
      <HeroSection />
      <TrustBar />
      <SectionDivider />
      <ClientMarquee />
    </main>
  );
}
