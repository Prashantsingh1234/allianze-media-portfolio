import {
  BarChart3,
  Clock3,
  Eye,
  Handshake,
  Lightbulb,
  Megaphone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { companyProfile } from "@/data/companyProfile";

export type IconContent = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type StoryStep = IconContent & {
  stage: string;
};

export type ProcessStep = IconContent & {
  step: string;
};

export const aboutIntro = {
  eyebrow: "About Allianze Media",
  title: "A Dubai agency built for brands that want more than activity.",
  description:
    "Allianze Media is a team of creative thinkers and problem solvers helping brands create human-centered digital experiences that attract, engage, and convert the right audience.",
  supporting:
    "The agency connects creativity, transparency, and results through a practical rhythm: understand the business, shape the message, and execute with care.",
};

export const storySteps: StoryStep[] = [
  {
    stage: "Beginning",
    icon: Sparkles,
    title: "Passion became the driver",
    description:
      "The profile frames the agency around passion, ambition, and the willingness to go the extra mile for clients.",
  },
  {
    stage: "Challenge",
    icon: Target,
    title: "Brands needed clarity online",
    description:
      "Allianze Media focuses on helping businesses establish a stronger digital presence across platforms where audiences already spend attention.",
  },
  {
    stage: "Vision",
    icon: Eye,
    title: "Human-centered digital experiences",
    description:
      "The agency's stated direction is to create experiences that attract, engage, and convert, while aiming to become a go-to marketing agency in the UAE.",
  },
  {
    stage: "Growth",
    icon: TrendingUp,
    title: "From execution to measurable outcomes",
    description:
      "The profile points to tangible business growth, ad spend managed, completed projects, sales generated, and strong client retention.",
  },
  {
    stage: "Today",
    icon: Users,
    title: "A multi-disciplinary creative team",
    description:
      "The team brings together marketing, copywriting, design, development, animation, ads, photography, and social media expertise.",
  },
];

export const coreValues: IconContent[] = [
  {
    icon: Sparkles,
    title: "Creativity",
    description: "Ideas are shaped to help brands stand out while staying aligned with business goals.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "The team stays ahead of digital trends and uses modern approaches to keep brands relevant.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    description: "Regular reporting and open communication keep clients informed throughout the campaign journey.",
  },
  {
    icon: Zap,
    title: "Fast Execution",
    description: "Efficient processes help clients save time while the agency handles execution with precision.",
  },
  {
    icon: Rocket,
    title: "Passion",
    description: "The profile repeatedly positions passion as the force behind the team's work and ambition.",
  },
  {
    icon: Handshake,
    title: "Win Together",
    description: "The agency connects performance with inspiration and treats client success as the central outcome.",
  },
  {
    icon: Workflow,
    title: "Adaptability",
    description: "The team welcomes new challenges and adjusts to change with practical, collaborative energy.",
  },
  {
    icon: Target,
    title: "Planning",
    description: "Strategy, message, and execution are connected before campaigns move into market.",
  },
];

export const whyChooseUs: IconContent[] = [
  {
    icon: Users,
    title: "Dedicated experts",
    description:
      "A skilled team covers multiple facets of digital marketing, giving clients guidance across strategy, content, ads, design, and development.",
  },
  {
    icon: TrendingUp,
    title: "Proven business growth",
    description:
      "The profile highlights a track record of driving tangible business growth through tailored digital marketing strategies.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent reporting",
    description:
      "Clients receive regular, detailed performance updates so they know what is happening and why it matters.",
  },
  {
    icon: Megaphone,
    title: "Established digital presence",
    description:
      "Allianze Media helps brands reach and engage target audiences across the platforms that shape buying decisions.",
  },
  {
    icon: Lightbulb,
    title: "Innovative approaches",
    description:
      "The team applies current technologies, trends, and marketing ideas to keep brands relevant in a fast-changing digital space.",
  },
  {
    icon: Clock3,
    title: "Time-saving delivery",
    description:
      "Streamlined processes allow business owners and teams to focus elsewhere while digital marketing work is handled with care.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    icon: Handshake,
    title: "Consult",
    description:
      "The work starts by looking beyond what and when, so the team can understand how the business works and why the campaign matters.",
  },
  {
    step: "02",
    icon: Target,
    title: "Plan",
    description:
      "Goals, audience, platforms, and messaging are shaped into a clear direction before production begins.",
  },
  {
    step: "03",
    icon: Sparkles,
    title: "Create",
    description:
      "Creative, content, design, development, ads, and media production come together around a human-centered experience.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Implement",
    description:
      "Campaigns and digital assets move into market with focused execution across the channels that matter.",
  },
  {
    step: "05",
    icon: BarChart3,
    title: "Report",
    description:
      "Performance is reviewed through transparent updates that help clients understand progress and next actions.",
  },
  {
    step: "06",
    icon: TrendingUp,
    title: "Grow",
    description:
      "The objective is practical growth: better visibility, stronger engagement, more conversions, and long-term client confidence.",
  },
];

export const achievementStats = companyProfile.stats;

export const growthTimeline: StoryStep[] = [
  {
    stage: "Started",
    icon: Sparkles,
    title: "A passion-led agency mindset",
    description:
      "The company story begins with creative ambition and a desire to help brands reach new heights.",
  },
  {
    stage: "Expanded services",
    icon: Workflow,
    title: "A broader digital marketing offering",
    description:
      "The profile lists branding, social media, web development, SEO, digital menus, email, Google Ads, apps, videos, and photo/video work.",
  },
  {
    stage: "Built team",
    icon: Users,
    title: "Nine creators across disciplines",
    description:
      "The profile records a team of nine with roles spanning copywriting, marketing, content, photography, animation, development, social, ads, and design.",
  },
  {
    stage: "Managed growth",
    icon: BarChart3,
    title: "750K in ad spend managed",
    description:
      "The profile records 750K spent on ads, 200+ completed projects, and 0.5+ million AED generated in sales.",
  },
  {
    stage: "Retention",
    icon: Handshake,
    title: "95% client retention",
    description:
      "Strong retention and 5.0 Google Reviews support the profile's emphasis on trust, responsiveness, quality, and results.",
  },
  {
    stage: "Future vision",
    icon: Rocket,
    title: "From UAE focus to global ambition",
    description:
      "The agency states a goal of becoming a go-to marketing agency in the UAE and hopefully going global in the near future.",
  },
];
