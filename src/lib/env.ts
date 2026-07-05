export const env = {
  siteUrl: import.meta.env.VITE_SITE_URL ?? "https://www.allianzemedia.com",
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL ?? "info@allianzemedia.com",
  contactPhone: import.meta.env.VITE_CONTACT_PHONE ?? "+971564081489",
} as const;
