import { describe, expect, it } from "vitest";

import { companyProfile } from "@/data/companyProfile";
import { contactMethods, legalPages } from "@/data/contactContent";
import { buildOrganizationSchema, buildSeoMeta } from "@/lib/seo/metadata";
import { routes } from "@/routes/paths";

describe("SEO and verified content", () => {
  it("keeps verified contact details available for conversion surfaces", () => {
    expect(contactMethods.map((method) => method.id)).toEqual([
      "phone",
      "email",
      "website",
      "whatsapp",
      "location",
      "hours",
    ]);
    expect(companyProfile.contact.email).toBe("info@allianzemedia.com");
    expect(companyProfile.contact.website).toBe("https://www.allianzemedia.com");
  });

  it("builds canonical URLs and organization JSON-LD", () => {
    const meta = buildSeoMeta({
      description: "Contact Allianze Media.",
      path: routes.contact,
      title: "Contact",
    });
    const schema = buildOrganizationSchema(companyProfile);

    expect(meta.canonical).toBe("https://www.allianzemedia.com/contact");
    expect(schema["@graph"].some((node) => node["@type"] === "Organization")).toBe(true);
    expect(schema["@graph"].some((node) => node["@type"] === "LocalBusiness")).toBe(true);
  });

  it("keeps legal copy transparent without inventing final counsel-approved terms", () => {
    expect(legalPages.privacy.description).toMatch(/reviewed by counsel/i);
    expect(legalPages.terms.description).toMatch(/reviewed by counsel/i);
  });
});
