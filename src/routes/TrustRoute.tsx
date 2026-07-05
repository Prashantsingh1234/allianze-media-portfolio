import { ClientLogosSection } from "@/components/trust/ClientLogosSection";
import { CompanyCulture } from "@/components/trust/CompanyCulture";
import { FinalTrustCta } from "@/components/trust/FinalTrustCta";
import { GoogleReviewsShowcase } from "@/components/trust/GoogleReviewsShowcase";
import { MeetTheTeam } from "@/components/trust/MeetTheTeam";
import { TeamIntro } from "@/components/trust/TeamIntro";
import { TestimonialsCarousel } from "@/components/trust/TestimonialsCarousel";
import { TrustIntro } from "@/components/trust/TrustIntro";
import { WhyClientsStay } from "@/components/trust/WhyClientsStay";
import { companyProfile } from "@/data/companyProfile";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildOrganizationSchema, buildSeoMeta, withBreadcrumb } from "@/lib/seo/metadata";

export function TrustRoute() {
  useDocumentSeo(
    buildSeoMeta({
      title: "Testimonials, Clients and Team | Allianze Media",
      description:
        "Explore Allianze Media Google Reviews, client proof, team members, company culture, and trust signals from the agency profile.",
      path: "/testimonials",
      schema: withBreadcrumb(buildOrganizationSchema(companyProfile), [
        { name: "Home", path: "/" },
        { name: "Testimonials", path: "/testimonials" },
      ]),
    }),
  );

  return (
    <main id="main-content" className="trust-page">
      <TrustIntro />
      <GoogleReviewsShowcase />
      <TestimonialsCarousel />
      <ClientLogosSection />
      <TeamIntro />
      <MeetTheTeam />
      <CompanyCulture />
      <WhyClientsStay />
      <FinalTrustCta />
    </main>
  );
}
