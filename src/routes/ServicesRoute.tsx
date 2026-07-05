import { FeaturedServices } from "@/components/services/FeaturedServices";
import { IndustriesSection } from "@/components/services/IndustriesSection";
import { ServiceCards } from "@/components/services/ServiceCards";
import { ServiceDeliveryProcess } from "@/components/services/ServiceDeliveryProcess";
import { ServiceExplorer } from "@/components/services/ServiceExplorer";
import { ServicesCta } from "@/components/services/ServicesCta";
import { ServicesIntro } from "@/components/services/ServicesIntro";
import { ServicesWork } from "@/components/services/ServicesWork";
import { companyProfile } from "@/data/companyProfile";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildOrganizationSchema, buildSeoMeta, withBreadcrumb } from "@/lib/seo/metadata";

export function ServicesRoute() {
  useDocumentSeo(
    buildSeoMeta({
      title: "Services | Allianze Media Digital Marketing Agency",
      description:
        "Explore Allianze Media services including branding, social media marketing, website design and development, SEO, Google Ads, email marketing, digital menus, mobile apps, animation, and photo/video.",
      path: "/services",
      schema: withBreadcrumb(buildOrganizationSchema(companyProfile), [
        { name: "Home", path: "/" },
        { name: "Services", path: "/services" },
      ]),
    }),
  );

  return (
    <main id="main-content" className="services-page">
      <ServicesIntro />
      <FeaturedServices />
      <ServiceCards />
      <ServiceExplorer />
      <ServiceDeliveryProcess />
      <IndustriesSection />
      <ServicesWork />
      <ServicesCta />
    </main>
  );
}
