import {
  BadgeCheck,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Camera,
  Code2,
  Handshake,
  LineChart,
  Megaphone,
  MousePointer2,
  PenTool,
  Search,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { companyProfile } from "@/data/companyProfile";
import { industries } from "@/data/servicesContent";
import type { CompanyStat, Review } from "@/types/company";

export type PortfolioStatus = "profile-evidence" | "case-study-ready";

export type ProjectResult = {
  label: string;
  value: string;
  context?: string;
};

export type ProjectGalleryItem = {
  label: string;
  alt: string;
};

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  description: string;
  industry: string;
  services: string[];
  technologies: string[];
  gallery: ProjectGalleryItem[];
  results: ProjectResult[];
  testimonial?: Review;
  client: string;
  year: string;
  status: PortfolioStatus;
  featured: boolean;
  businessGoal: string;
  challenge: string;
  solution: string;
  outcome: string;
  sourceNote: string;
};

export type PortfolioFilter = {
  label: string;
  value: string;
};

export type PortfolioTechnologyGroup = {
  icon: LucideIcon;
  title: string;
  tools: string[];
};

export type PortfolioProcessStep = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
};

export const portfolioIntro = {
  eyebrow: "Portfolio",
  title: "Proof built from real profile signals, ready for deeper case studies.",
  description:
    "The company profile verifies services, client categories, testimonials, 200+ completed projects, 50+ leading companies, 750K in ad spend, 0.5+ million AED generated in sales, and 95% client retention.",
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "plus-education-brand-campaign",
    slug: "plus-education-brand-campaign",
    title: "Education Brand & Campaign Strategy",
    description:
      "A profile-backed proof record from Plus Educational Institute, focused on brand development through logo design and ad campaign strategy.",
    industry: "Education",
    services: ["Branding", "Google Ads Management", "Social Media Marketing"],
    technologies: ["Logo systems", "Campaign strategy", "Ad campaign planning"],
    gallery: [
      { label: "Brand system", alt: "Abstract brand system panel for an education marketing project" },
      { label: "Campaign plan", alt: "Campaign strategy board for education audience growth" },
      { label: "Performance path", alt: "Marketing performance path visualization for education inquiries" },
    ],
    results: [{ label: "Google review proof", value: "5.0" }],
    testimonial: companyProfile.reviews.reviewers[0],
    client: "Plus Educational Institute",
    year: "Profile source",
    status: "profile-evidence",
    featured: true,
    businessGoal: "Develop a stronger brand message and campaign strategy.",
    challenge: "Discovery details can be expanded once the client approves deeper case-study context.",
    solution:
      "The testimonial verifies logo design and ad campaign strategy that helped communicate the right message.",
    outcome: "The client highlighted professionalism and results in the profile testimonial.",
    sourceNote: "Based on the profile testimonial from Naveen Bhatiya, Manager at Plus Educational Institute.",
  },
  {
    id: "restaurant-online-presence",
    slug: "restaurant-online-presence",
    title: "Restaurant Online Presence",
    description:
      "A restaurant-owner proof record focused on building an online presence designed to stand out and support business growth.",
    industry: "Restaurants",
    services: ["Social Media Marketing", "Digital Menus", "Photo & Videography", "Branding"],
    technologies: ["Social content", "Digital menu design", "Photo and video assets"],
    gallery: [
      { label: "Menu experience", alt: "Premium digital menu presentation for restaurant marketing" },
      { label: "Social content", alt: "Restaurant social media campaign visuals" },
      { label: "Brand presence", alt: "Restaurant online presence concept board" },
    ],
    results: [{ label: "Profile review rating", value: "5.0" }],
    testimonial: companyProfile.reviews.reviewers[1],
    client: "Restaurant owner",
    year: "Profile source",
    status: "profile-evidence",
    featured: true,
    businessGoal: "Create a distinctive online presence tailored to boost the business.",
    challenge: "Project scope and timeline can be expanded once deeper source material is approved.",
    solution:
      "The testimonial verifies an online presence that stands out and is tailored toward business growth.",
    outcome: "The client recommended Allianze Media for online presence work.",
    sourceNote: "Based on the profile testimonial from Sahnaj, Restaurant Owner.",
  },
  {
    id: "business-profile-design",
    slug: "business-profile-design",
    title: "Printed & Online Business Profile",
    description:
      "A profile-backed design proof record for a high-quality business profile delivered in printed and online versions.",
    industry: "Professional Services",
    services: ["Branding", "Website Design & Development", "Photo & Videography"],
    technologies: ["Profile design", "Digital presentation", "Print-ready layout"],
    gallery: [
      { label: "Profile layout", alt: "Business profile layout system for print and online use" },
      { label: "Digital version", alt: "Online business profile presentation mockup" },
      { label: "Brand detail", alt: "Business profile design detail panel" },
    ],
    results: [{ label: "Usable long-term asset", value: "Verified" }],
    testimonial: companyProfile.reviews.reviewers[2],
    client: "Profile design client",
    year: "Profile source",
    status: "profile-evidence",
    featured: false,
    businessGoal: "Create a business profile suitable for both print and online use.",
    challenge: "Timeline, budget, and project constraints can be added after source verification.",
    solution:
      "The testimonial verifies patient, creative design work and a high-quality profile worth the investment.",
    outcome: "The client stated the business profile could be used for a long time.",
    sourceNote: "Based on the profile testimonial attributed to Fahzan Alam.",
  },
  {
    id: "ecommerce-social-awareness",
    slug: "ecommerce-social-awareness",
    title: "E-commerce Social Awareness",
    description:
      "An e-commerce proof record connected to social media and online marketing awareness for business growth.",
    industry: "E-commerce",
    services: ["Social Media Marketing", "Google Ads Management", "Email Marketing"],
    technologies: ["Social campaigns", "Online marketing", "Audience awareness"],
    gallery: [
      { label: "Awareness campaign", alt: "E-commerce awareness campaign visual system" },
      { label: "Audience growth", alt: "E-commerce audience growth board" },
      { label: "Sales path", alt: "E-commerce marketing funnel visualization" },
    ],
    results: [{ label: "Business awareness", value: "Improved" }],
    testimonial: companyProfile.reviews.reviewers[3],
    client: "E-commerce store owner",
    year: "Profile source",
    status: "profile-evidence",
    featured: false,
    businessGoal: "Increase business and market awareness through social and online marketing.",
    challenge: "Channel-level metrics can be added when approved performance data is available.",
    solution:
      "The testimonial verifies support with business growth and market awareness through online marketing.",
    outcome: "The client described the services as helpful for business and market awareness.",
    sourceNote: "Based on the profile testimonial from Jitendra, Ecommerce Store Owner.",
  },
];

export const portfolioFilters: PortfolioFilter[] = [
  { label: "All", value: "all" },
  { label: "Branding", value: "Branding" },
  { label: "Google Ads", value: "Google Ads Management" },
  { label: "Social Media", value: "Social Media Marketing" },
  { label: "Web Development", value: "Website Design & Development" },
  { label: "Photography", value: "Photo & Videography" },
  { label: "Email Marketing", value: "Email Marketing" },
];

export const portfolioMetrics: CompanyStat[] = companyProfile.stats;

export const portfolioIndustries = industries;

export const portfolioTechnology: PortfolioTechnologyGroup[] = [
  {
    icon: BarChart3,
    title: "Marketing platforms",
    tools: ["Google Ads", "Campaign management", "Performance reporting"],
  },
  {
    icon: Search,
    title: "Search and analytics",
    tools: ["SEO planning", "Metadata", "Search content", "Conversion tracking"],
  },
  {
    icon: Code2,
    title: "Web delivery",
    tools: ["Responsive UI", "Frontend development", "Digital presentation", "SEO-ready structure"],
  },
  {
    icon: PenTool,
    title: "Creative systems",
    tools: ["Logo systems", "Brand visuals", "Campaign assets", "Digital art"],
  },
  {
    icon: Camera,
    title: "Media production",
    tools: ["Photography", "Videography", "Menu visuals", "Social media content"],
  },
  {
    icon: Megaphone,
    title: "Communication",
    tools: ["Social content", "Email campaigns", "Audience messaging", "Reporting"],
  },
];

export const portfolioProcess: PortfolioProcessStep[] = [
  {
    step: "01",
    icon: Target,
    title: "Discover",
    description: "Understand the business, audience, target outcome, and reason the work matters.",
  },
  {
    step: "02",
    icon: Search,
    title: "Research",
    description: "Review channels, competitors, content needs, and the customer decision path.",
  },
  {
    step: "03",
    icon: Workflow,
    title: "Strategy",
    description: "Shape the message, structure, creative direction, and campaign plan.",
  },
  {
    step: "04",
    icon: Sparkles,
    title: "Design",
    description: "Create branded assets, interface systems, campaign visuals, and production direction.",
  },
  {
    step: "05",
    icon: MousePointer2,
    title: "Launch",
    description: "Move the work into the channels and formats where customers will experience it.",
  },
  {
    step: "06",
    icon: LineChart,
    title: "Optimize",
    description: "Use reporting and performance signals to improve execution after launch.",
  },
  {
    step: "07",
    icon: BadgeCheck,
    title: "Scale",
    description: "Extend what works into stronger presence, deeper engagement, and repeatable growth.",
  },
];

export const portfolioProof = [
  {
    icon: BriefcaseBusiness,
    title: "200+ completed projects",
    description: "The profile records completed project volume without detailing individual case studies.",
  },
  {
    icon: Handshake,
    title: "95% client retention",
    description: "Retention supports the trust story behind the portfolio experience.",
  },
  {
    icon: BookOpen,
    title: "Case study architecture ready",
    description: "Future project details can be added through structured data without rebuilding the UI.",
  },
];
