import { env } from "@/lib/env";
import type { CompanyProfile } from "@/types/company";
import type { JsonLdGraph, JsonLdObject, SeoMeta } from "@/types/seo";

export type BreadcrumbTrail = { name: string; path: string }[];

/** A single BreadcrumbList node for a page's structured-data graph. */
export function breadcrumbNode(trail: BreadcrumbTrail): JsonLdObject {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, env.siteUrl).toString(),
    })),
  };
}

/** Appends a BreadcrumbList to an existing structured-data graph. */
export function withBreadcrumb(base: JsonLdGraph, trail: BreadcrumbTrail): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [...base["@graph"], breadcrumbNode(trail)],
  };
}

type SeoInput = {
  title: string;
  description: string;
  path: string;
  schema?: JsonLdGraph;
};

export function buildSeoMeta({ title, description, path, schema }: SeoInput): SeoMeta {
  return {
    title,
    description,
    canonical: new URL(path, env.siteUrl).toString(),
    schema,
  };
}

/**
 * Builds the site-wide structured data from verified profile facts only.
 * Keep unverified address, social, and legal details out of this graph until client confirmation.
 */
export function buildOrganizationSchema(profile: CompanyProfile): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${env.siteUrl}/#organization`,
        name: profile.name,
        url: profile.contact.website,
        email: profile.contact.email,
        telephone: profile.contact.phone,
        slogan: profile.tagline,
        description: profile.positioning,
        areaServed: "United Arab Emirates",
        knowsAbout: profile.services,
      },
      {
        "@type": "LocalBusiness",
        "@id": `${env.siteUrl}/#local-business`,
        name: profile.name,
        url: profile.contact.website,
        email: profile.contact.email,
        telephone: profile.contact.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: profile.reviews.rating,
          reviewCount: profile.reviews.reviewers.length,
        },
      },
      ...profile.services.map((service) => ({
        "@type": "Service",
        provider: {
          "@id": `${env.siteUrl}/#organization`,
        },
        areaServed: "United Arab Emirates",
        name: service,
      })),
    ],
  };
}
