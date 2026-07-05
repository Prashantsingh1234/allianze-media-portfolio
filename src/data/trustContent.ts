import {
  BadgeCheck,
  BarChart3,
  Camera,
  Code2,
  FileText,
  Film,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Megaphone,
  MessageSquareText,
  PenTool,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { companyProfile } from "@/data/companyProfile";

export type TrustReview = {
  id: string;
  name: string;
  role?: string;
  company?: string;
  businessType: string;
  rating: string;
  reviewDate: string;
  quote: string;
};

export type TrustClient = {
  id: string;
  name: string;
  category: string;
  source: string;
};

export type TrustTeamMember = {
  id: string;
  name: string;
  role: string;
  department: string;
  bio?: string;
  skills: string[];
  experience: string;
  projects: string;
  socialLinks: Array<{ label: string; href: string }>;
  icon: LucideIcon;
};

export type TrustCultureValue = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type TrustReason = {
  icon: LucideIcon;
  title: string;
  description: string;
  metric?: string;
};

export const trustIntro = {
  eyebrow: "Trust",
  title: "Real people, real reviews, and a team clients can rely on.",
  description:
    "The company profile shows a 5.0 Google Reviews rating, 95% client retention, 50+ companies served, and a nine-person creative team across marketing, design, content, development, ads, animation, and media.",
};

export const googleReviews: TrustReview[] = [
  {
    id: "naveen-bhatiya",
    name: "Naveen Bhatiya",
    role: "Manager",
    company: "Plus Educational Institute",
    businessType: "Education",
    rating: companyProfile.reviews.rating,
    reviewDate: "Source profile date unavailable",
    quote: companyProfile.reviews.reviewers[0]?.quote ?? "",
  },
  {
    id: "sahnaj",
    name: "Sahnaj",
    role: "Restaurant Owner",
    businessType: "Restaurant",
    rating: companyProfile.reviews.rating,
    reviewDate: "Source profile date unavailable",
    quote: companyProfile.reviews.reviewers[1]?.quote ?? "",
  },
  {
    id: "fahzan-alam",
    name: "Fahzan Alam",
    role: "Marketing Manager",
    company: "Globle",
    businessType: "Business profile design",
    rating: companyProfile.reviews.rating,
    reviewDate: "Source profile date unavailable",
    quote: companyProfile.reviews.reviewers[2]?.quote ?? "",
  },
  {
    id: "jitendra",
    name: "Jitendra",
    role: "Ecommerce Store Owner",
    businessType: "E-commerce",
    rating: companyProfile.reviews.rating,
    reviewDate: "Source profile date unavailable",
    quote: companyProfile.reviews.reviewers[3]?.quote ?? "",
  },
];

export const trustClients: TrustClient[] = [
  {
    id: "leading-companies",
    name: "50+ Leading Companies",
    category: "Verified profile metric",
    source: "Company profile",
  },
  {
    id: "plus-educational-institute",
    name: "Plus Educational Institute",
    category: "Education",
    source: "Google review in profile",
  },
  {
    id: "restaurant-owner",
    name: "Restaurant Owner",
    category: "Hospitality",
    source: "Google review in profile",
  },
  {
    id: "globle",
    name: "Globle",
    category: "Marketing management",
    source: "Google review in profile",
  },
  {
    id: "ecommerce-store-owner",
    name: "Ecommerce Store Owner",
    category: "E-commerce",
    source: "Google review in profile",
  },
  {
    id: "major-global-corporations",
    name: "Major Global Corporations",
    category: "Experience signal",
    source: "Company profile wording",
  },
];

const teamIcons = [FileText, Megaphone, PenTool, Camera, Film, Code2, Users, BarChart3, Sparkles];

export const trustTeam = companyProfile.team.map<TrustTeamMember>((member, index) => {
  const department = getDepartment(member.role);

  return {
    id: member.name.toLowerCase().replace(/\s+/g, "-"),
    name: member.name,
    role: member.role,
    department,
    skills: getSkills(member.role),
    experience: "Role verified in the company profile; expanded biography can be added after team approval.",
    projects: "Project assignments can be linked once approved case-study credits are confirmed.",
    socialLinks: [],
    icon: teamIcons[index] ?? Users,
  };
});

export const cultureValues: TrustCultureValue[] = [
  {
    icon: Sparkles,
    title: "Creativity",
    description: "The profile positions creativity as a core force behind human-centered digital experiences.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "The agency stays ahead of trends and technologies to keep brands relevant.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    description: "Regular, detailed reporting keeps clients informed every step of the way.",
  },
  {
    icon: Zap,
    title: "Fast pace execution",
    description: "Efficient processes help clients save time while the team handles execution.",
  },
  {
    icon: HeartHandshake,
    title: "Win together",
    description: "The profile frames client success as the agency's central commitment.",
  },
  {
    icon: Workflow,
    title: "Adaptability",
    description: "The team welcomes new challenges and adjusts to changes in the process.",
  },
];

export const retentionReasons: TrustReason[] = [
  {
    icon: Users,
    title: "Dedicated team of experts",
    description:
      "The profile highlights skilled professionals across multiple digital marketing disciplines.",
    metric: "09 team members",
  },
  {
    icon: ShieldCheck,
    title: "Transparent communication",
    description:
      "Detailed reports and regular updates keep clients informed about campaign performance.",
    metric: "Regular reporting",
  },
  {
    icon: Target,
    title: "Tailored growth strategy",
    description:
      "The agency says it uses strategies tailored to each client's unique needs.",
    metric: "Business growth focus",
  },
  {
    icon: BadgeCheck,
    title: "Client satisfaction",
    description:
      "The profile records strong retention and a 5.0 Google Reviews rating.",
    metric: "95% retention",
  },
  {
    icon: MessageSquareText,
    title: "Responsive collaboration",
    description:
      "Testimonials mention responsiveness, engagement in the process, and adjustment to changes.",
    metric: "5.0 reviews",
  },
  {
    icon: Handshake,
    title: "Commitment to success",
    description:
      "The profile states the team works to exceed expectations and help businesses thrive.",
    metric: "Client-first",
  },
];

export const trustAwards = {
  title: "Awards",
  note: "No awards are listed in the company profile, so this phase does not display award claims.",
};

function getDepartment(role: string) {
  if (role.includes("Developer")) {
    return "Development";
  }

  if (role.includes("Ads")) {
    return "Performance Marketing";
  }

  if (role.includes("Animator") || role.includes("Graphic") || role.includes("Photographer")) {
    return "Creative Production";
  }

  if (role.includes("Writer") || role.includes("Copywriter")) {
    return "Content";
  }

  if (role.includes("Social") || role.includes("Marketing")) {
    return "Marketing";
  }

  return "Creative Team";
}

function getSkills(role: string) {
  if (role.includes("Developer")) {
    return ["Frontend", "Digital experiences", "Implementation"];
  }

  if (role.includes("Ads")) {
    return ["Google Ads", "Campaigns", "Reporting"];
  }

  if (role.includes("Animator")) {
    return ["Animation", "Digital art", "Explainer videos"];
  }

  if (role.includes("Graphic")) {
    return ["Graphic design", "Photography", "Brand visuals"];
  }

  if (role.includes("Photographer")) {
    return ["Photography", "Videography", "Visual direction"];
  }

  if (role.includes("Writer") || role.includes("Copywriter")) {
    return ["Copywriting", "Content", "Messaging"];
  }

  if (role.includes("Social")) {
    return ["Social media", "Community", "Content planning"];
  }

  if (role.includes("Marketing")) {
    return ["Marketing", "Campaigns", "Execution"];
  }

  return ["Creative strategy", "Execution", "Collaboration"];
}
