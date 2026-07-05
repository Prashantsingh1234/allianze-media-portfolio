import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfoCards } from "@/components/contact/ContactInfoCards";
import { FaqSection } from "@/components/contact/FaqSection";
import { NewsletterSection } from "@/components/contact/NewsletterSection";
import { OfficeLocation } from "@/components/contact/OfficeLocation";
import { companyProfile } from "@/data/companyProfile";
import { contactFaqs } from "@/data/contactContent";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { breadcrumbNode, buildOrganizationSchema, buildSeoMeta } from "@/lib/seo/metadata";
import { routes } from "@/routes/paths";
import type { JsonLdGraph, JsonLdObject } from "@/types/seo";

const organizationSchema = buildOrganizationSchema(companyProfile);
const contactPageSchema = {
  "@type": "ContactPage",
  "@id": `${companyProfile.contact.website}${routes.contact}#contact-page`,
  name: "Contact Allianze Media",
  url: `${companyProfile.contact.website}${routes.contact}`,
  mainEntity: {
    "@type": "Organization",
    name: companyProfile.name,
    email: companyProfile.contact.email,
    telephone: companyProfile.contact.phone,
    url: companyProfile.contact.website,
  },
} satisfies JsonLdObject;

const faqPageSchema = {
  "@type": "FAQPage",
  "@id": `${companyProfile.contact.website}${routes.contact}#faq`,
  mainEntity: contactFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
} satisfies JsonLdObject;

const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    ...organizationSchema["@graph"],
    contactPageSchema,
    faqPageSchema,
    breadcrumbNode([
      { name: "Home", path: "/" },
      { name: "Contact", path: routes.contact },
    ]),
  ],
} satisfies JsonLdGraph;

const seo = buildSeoMeta({
  title: "Contact Allianze Media | Start Your Digital Growth Project",
  description:
    "Contact Allianze Media in Dubai for branding, web, SEO, social media, Google Ads, content, app development, and growth-focused digital marketing inquiries.",
  path: routes.contact,
  schema: contactSchema,
});

export function ContactRoute() {
  useDocumentSeo(seo);

  return (
    <main id="main-content">
      <ContactHero />
      <ContactInfoCards />
      <OfficeLocation />
      <FaqSection />
      <NewsletterSection />
    </main>
  );
}
