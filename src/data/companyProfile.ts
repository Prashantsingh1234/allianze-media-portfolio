import { env } from "@/lib/env";
import type { CompanyProfile } from "@/types/company";

export const companyProfile = {
  name: "Allianze Media",
  tagline: "Your Growth, Our Mission",
  positioning:
    "A leading Dubai-based digital marketing agency helping brands create human-centered digital experiences that attract, engage, and convert the right audience.",
  mission: "To help you step up your marketing game to reach new heights.",
  values: [
    "Be passionate",
    "Be adaptable",
    "Win together",
    "Creativity",
    "Transparency",
    "Results",
    "Innovation",
    "Fast pace execution",
    "Planning",
  ],
  services: [
    "Branding",
    "Social Media Marketing",
    "Website Design & Development",
    "Search Engine Optimization (SEO)",
    "Digital Menus",
    "Email Marketing",
    "Google Ads Management",
    "Mobile App Design & Development",
    "Animated Explainer Videos",
    "Photo & Videography",
  ],
  clients: [
    "50+ leading companies",
    "Plus Educational Institute",
    "Restaurant owners",
    "Ecommerce stores",
    "Globle",
    "Major global corporations",
  ],
  stats: [
    { label: "Trusted by leading companies", value: "50+" },
    { label: "Generated in sales", value: "0.5+ million", context: "AED" },
    { label: "Completed projects", value: "200+" },
    { label: "Team members", value: "09" },
    { label: "Spent on ads", value: "750K" },
    { label: "Client retention", value: "95%" },
  ],
  team: [
    { name: "Akhilesh", role: "Bilingual Copywriter" },
    { name: "Sanya", role: "Digital Marketing Executive" },
    { name: "Faraz", role: "Content Writer" },
    { name: "Raghav", role: "Photographer" },
    { name: "Abhinav", role: "Senior Animator & Digital Artist" },
    { name: "Ramani", role: "Senior Developer" },
    { name: "Aymane", role: "Social Media Manager" },
    { name: "Adeel", role: "Google Ads Manager" },
    { name: "Devendra Rathi", role: "Senior Graphic Designer & Photographer" },
  ],
  reviews: {
    rating: "5.0",
    reviewers: [
      {
        name: "Naveen Bhatiya",
        role: "Manager, Plus Educational Institute",
        quote:
          "Allianze Media helped develop our brand through powerful logo design and ad campaign strategy, strategically getting across the right message.",
      },
      {
        name: "Sahnaj",
        role: "Restaurant Owner",
        quote:
          "We highly recommend Allianze Media if you are looking to create an online presence that stands out and is tailored to boost your business.",
      },
      {
        name: "Fahzan Alam",
        role: "Marketing Manager",
        quote:
          "What impressed me the most was their engagement in the process and ability to adjust to the changes.",
      },
      {
        name: "Jitendra",
        role: "Ecommerce Store Owner",
        quote:
          "They helped a lot to increase my business and market awareness. They know exactly how social media and online marketing works.",
      },
    ],
  },
  contact: {
    phone: env.contactPhone,
    email: env.contactEmail,
    website: env.siteUrl,
  },
} satisfies CompanyProfile;
