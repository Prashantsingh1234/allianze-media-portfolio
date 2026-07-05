import {
  AppWindow,
  BadgeCheck,
  BarChart3,
  Camera,
  Code2,
  Compass,
  FileText,
  Film,
  GraduationCap,
  LineChart,
  Mail,
  Megaphone,
  MenuSquare,
  MousePointer2,
  PenTool,
  Search,
  ShoppingBag,
  Store,
  Target,
  Users,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Service = {
  id: string;
  icon: LucideIcon;
  title: string;
  shortTitle: string;
  description: string;
  benefits: string[];
  technologies: string[];
  outcome: string;
  overview: string;
  businessValue: string;
  process: string[];
  deliverables: string[];
  idealClients: string[];
  related: string[];
  featured?: boolean;
};

export type Industry = {
  icon: LucideIcon;
  name: string;
  description: string;
};

export type ServiceProcessStep = {
  icon: LucideIcon;
  step: string;
  title: string;
  description: string;
};

export const servicesIntro = {
  eyebrow: "Services",
  title: "Full-service digital marketing shaped around business growth.",
  description:
    "Allianze Media offers the capabilities listed in the company profile: brand building, social media, websites, SEO, menus, email, Google Ads, mobile apps, animated video, and photo/video production.",
};

export const services: Service[] = [
  {
    id: "branding",
    icon: PenTool,
    title: "Branding",
    shortTitle: "Branding",
    description:
      "Identity systems and campaign direction that help a business show up with clarity, confidence, and a message people remember.",
    benefits: ["Clearer positioning", "Stronger first impression", "Consistent visual language"],
    technologies: ["Logo systems", "Brand messaging", "Campaign strategy"],
    outcome: "A brand presence that stands out and supports marketing decisions.",
    overview:
      "Branding turns the business into a recognizable experience, from identity choices to the message used across campaigns.",
    businessValue:
      "A clearer brand makes digital marketing easier to trust, easier to remember, and easier to scale across platforms.",
    process: ["Understand the business", "Shape the message", "Design identity assets", "Prepare campaign usage"],
    deliverables: ["Logo direction", "Brand visuals", "Messaging guidance", "Campaign-ready assets"],
    idealClients: ["New businesses", "Growing brands", "Teams preparing ad campaigns"],
    related: ["Social Media Marketing", "Website Design & Development", "Google Ads Management"],
    featured: true,
  },
  {
    id: "social-media-marketing",
    icon: Megaphone,
    title: "Social Media Marketing",
    shortTitle: "Social",
    description:
      "Platform-focused marketing that helps brands reach, engage, and convert audiences through consistent digital presence.",
    benefits: ["Audience engagement", "Brand awareness", "Consistent content presence"],
    technologies: ["Content planning", "Creative production", "Campaign management"],
    outcome: "A stronger social presence built around attention, relevance, and conversion.",
    overview:
      "Social media marketing gives the brand a regular voice and a practical way to connect with its target audience.",
    businessValue:
      "The profile highlights digital presence and business growth. Social media is one of the core ways that visibility becomes demand.",
    process: ["Define audience", "Plan content", "Create campaign assets", "Measure response"],
    deliverables: ["Content direction", "Campaign creatives", "Publishing rhythm", "Performance reporting"],
    idealClients: ["Restaurants", "E-commerce stores", "Local businesses", "Growing service brands"],
    related: ["Branding", "Animated Explainer Videos", "Photo & Videography"],
    featured: true,
  },
  {
    id: "website-design-development",
    icon: Code2,
    title: "Website Design & Development",
    shortTitle: "Websites",
    description:
      "Human-centered websites designed to attract the right audience, communicate trust, and support business conversion.",
    benefits: ["Premium digital presence", "Better conversion paths", "Scalable web foundation"],
    technologies: ["Responsive UI", "Frontend development", "SEO-ready structure"],
    outcome: "A website that works as a credibility engine for the business.",
    overview:
      "Website design and development creates the digital home where brand, service clarity, and conversion meet.",
    businessValue:
      "The profile emphasizes experiences that attract, engage, and convert. A modern website is the strongest owned platform for that goal.",
    process: ["Map goals", "Plan structure", "Design interface", "Develop responsive pages", "Prepare for optimization"],
    deliverables: ["Website UI", "Responsive build", "Conversion sections", "Launch-ready structure"],
    idealClients: ["Service businesses", "Education brands", "E-commerce stores", "Corporate brands"],
    related: ["Branding", "Search Engine Optimization (SEO)", "Google Ads Management"],
    featured: true,
  },
  {
    id: "seo",
    icon: Search,
    title: "Search Engine Optimization (SEO)",
    shortTitle: "SEO",
    description:
      "Search visibility work that helps customers find the business when they are actively looking for answers, services, or solutions.",
    benefits: ["Organic discoverability", "Higher-intent traffic", "Stronger content structure"],
    technologies: ["Technical SEO", "On-page SEO", "Search content planning"],
    outcome: "A stronger route from search demand to qualified website visits.",
    overview:
      "SEO improves how clearly search engines and customers understand the business, its services, and its relevance.",
    businessValue:
      "Search supports long-term visibility and helps digital presence continue working beyond paid campaigns.",
    process: ["Review site structure", "Map service keywords", "Optimize pages", "Track search performance"],
    deliverables: ["SEO recommendations", "Optimized page structure", "Metadata direction", "Search reporting"],
    idealClients: ["Local businesses", "Service brands", "Education providers", "E-commerce stores"],
    related: ["Website Design & Development", "Email Marketing", "Google Ads Management"],
    featured: true,
  },
  {
    id: "digital-menus",
    icon: MenuSquare,
    title: "Digital Menus",
    shortTitle: "Menus",
    description:
      "Modern menu experiences that help restaurants present offerings clearly and improve the customer journey.",
    benefits: ["Cleaner presentation", "Easy updates", "Better customer browsing"],
    technologies: ["Menu structure", "Digital design", "Responsive presentation"],
    outcome: "A sharper restaurant touchpoint that supports customer decisions.",
    overview:
      "Digital menus turn a practical restaurant need into a polished branded experience for guests.",
    businessValue:
      "For restaurants, menus are not only information. They influence attention, ordering confidence, and brand perception.",
    process: ["Structure categories", "Design menu experience", "Prepare digital access", "Refine for readability"],
    deliverables: ["Digital menu layout", "Category structure", "Visual menu assets", "Responsive presentation"],
    idealClients: ["Restaurants", "Hospitality businesses", "Food brands"],
    related: ["Branding", "Photo & Videography", "Social Media Marketing"],
  },
  {
    id: "email-marketing",
    icon: Mail,
    title: "Email Marketing",
    shortTitle: "Email",
    description:
      "Relationship-focused campaigns that help businesses keep audiences informed, engaged, and ready for the next offer.",
    benefits: ["Audience retention", "Repeat engagement", "Direct communication"],
    technologies: ["Campaign copy", "Email structure", "Performance reporting"],
    outcome: "A direct channel that keeps the brand close to existing and potential customers.",
    overview:
      "Email marketing supports ongoing communication with people who have already shown interest in the business.",
    businessValue:
      "The profile values transparent communication and conversion. Email helps brands nurture attention after the first touchpoint.",
    process: ["Segment audience", "Plan message", "Create campaign", "Review engagement"],
    deliverables: ["Email copy", "Campaign layout", "Audience messaging", "Performance notes"],
    idealClients: ["E-commerce stores", "Education providers", "Service businesses"],
    related: ["Branding", "Search Engine Optimization (SEO)", "Website Design & Development"],
  },
  {
    id: "google-ads-management",
    icon: BarChart3,
    title: "Google Ads Management",
    shortTitle: "Google Ads",
    description:
      "Campaign management for search and demand capture, supported by planning, execution, reporting, and optimization.",
    benefits: ["High-intent reach", "Performance visibility", "Campaign optimization"],
    technologies: ["Google Ads", "Conversion tracking", "Performance reporting"],
    outcome: "Paid campaigns that connect marketing spend with clearer business opportunities.",
    overview:
      "Google Ads management helps businesses reach people when they are actively searching or comparing options.",
    businessValue:
      "The company profile records 750K spent on ads and emphasizes reporting, making paid performance a core trust signal.",
    process: ["Clarify goal", "Structure campaign", "Launch ads", "Report and optimize"],
    deliverables: ["Campaign structure", "Ad copy direction", "Audience targeting", "Performance reports"],
    idealClients: ["Local businesses", "E-commerce stores", "Service companies", "Education providers"],
    related: ["Website Design & Development", "Search Engine Optimization (SEO)", "Branding"],
    featured: true,
  },
  {
    id: "mobile-app-design-development",
    icon: AppWindow,
    title: "Mobile App Design & Development",
    shortTitle: "Mobile Apps",
    description:
      "Mobile app experiences designed around usability, brand trust, and practical digital interaction.",
    benefits: ["Custom digital experience", "Better user access", "Brand-owned platform"],
    technologies: ["App UI", "Mobile UX", "Frontend implementation"],
    outcome: "A mobile product experience that brings customers closer to the business.",
    overview:
      "Mobile app design and development extends the brand into a dedicated digital product experience.",
    businessValue:
      "For businesses ready for a deeper customer touchpoint, a mobile app can make interaction more direct and repeatable.",
    process: ["Define use case", "Plan experience", "Design screens", "Develop app interface"],
    deliverables: ["App UX flow", "Interface design", "Mobile-ready screens", "Development foundation"],
    idealClients: ["Growing brands", "Service businesses", "E-commerce stores"],
    related: ["Website Design & Development", "Branding", "Email Marketing"],
  },
  {
    id: "animated-explainer-videos",
    icon: Film,
    title: "Animated Explainer Videos",
    shortTitle: "Explainers",
    description:
      "Animated storytelling that helps brands simplify messages, explain offers, and make complex ideas easier to understand.",
    benefits: ["Clearer explanation", "Stronger campaign storytelling", "Reusable visual content"],
    technologies: ["Animation", "Script flow", "Digital art"],
    outcome: "A sharper way to explain the business, product, or offer in a format audiences can process quickly.",
    overview:
      "Animated explainers help a business communicate what it does and why it matters without overwhelming the audience.",
    businessValue:
      "The profile includes senior animation and digital art expertise, making animated storytelling part of the creative service mix.",
    process: ["Clarify message", "Write flow", "Design visual style", "Animate the story"],
    deliverables: ["Explainer concept", "Script direction", "Animated video assets", "Campaign-ready creative"],
    idealClients: ["Education providers", "Service brands", "Digital products", "Corporate brands"],
    related: ["Branding", "Social Media Marketing", "Website Design & Development"],
  },
  {
    id: "photo-videography",
    icon: Camera,
    title: "Photo & Videography",
    shortTitle: "Media",
    description:
      "Visual production that gives brands original assets for campaigns, websites, menus, social media, and storytelling.",
    benefits: ["Authentic brand visuals", "Campaign-ready media", "Stronger product presentation"],
    technologies: ["Photography", "Videography", "Creative direction"],
    outcome: "A stronger visual library that makes marketing feel real, specific, and ownable.",
    overview:
      "Photo and video production turns the actual business into usable digital assets instead of relying on generic visuals.",
    businessValue:
      "Original media supports social campaigns, menu presentation, brand credibility, and website conversion.",
    process: ["Plan shot needs", "Produce visuals", "Select assets", "Prepare campaign formats"],
    deliverables: ["Photo assets", "Video assets", "Edited campaign media", "Visual direction"],
    idealClients: ["Restaurants", "E-commerce stores", "Local businesses", "Service brands"],
    related: ["Social Media Marketing", "Digital Menus", "Branding"],
  },
];

export const serviceProcess: ServiceProcessStep[] = [
  {
    step: "01",
    icon: Compass,
    title: "Discovery",
    description: "Understand the business, audience, offer, and reason the service matters.",
  },
  {
    step: "02",
    icon: Search,
    title: "Research",
    description: "Look at platforms, search behavior, content needs, and competitive signals.",
  },
  {
    step: "03",
    icon: Target,
    title: "Strategy",
    description: "Shape the service into a focused plan with clear priorities and campaign logic.",
  },
  {
    step: "04",
    icon: PenTool,
    title: "Creation",
    description: "Design, write, build, produce, or structure the assets needed for launch.",
  },
  {
    step: "05",
    icon: MousePointer2,
    title: "Implementation",
    description: "Move the work into market across the channels and platforms that matter.",
  },
  {
    step: "06",
    icon: LineChart,
    title: "Optimization",
    description: "Review performance, improve execution, and keep the service aligned with growth.",
  },
  {
    step: "07",
    icon: FileText,
    title: "Reporting",
    description: "Keep clients informed through transparent updates and clear next steps.",
  },
];

export const industries: Industry[] = [
  {
    icon: Store,
    name: "Restaurants",
    description: "Supported by restaurant owner reviews and service fit across menus, media, social, and ads.",
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "Supported by the Plus Educational Institute review and clear needs around trust and inquiries.",
  },
  {
    icon: ShoppingBag,
    name: "E-commerce",
    description: "Supported by the e-commerce store owner review and services like ads, SEO, email, and media.",
  },
  {
    icon: Users,
    name: "Growing businesses",
    description: "Supported by the profile's broader positioning around helping brands grow online.",
  },
  {
    icon: BadgeCheck,
    name: "Corporate brands",
    description: "Supported by the profile's reference to experience with major global corporations.",
  },
  {
    icon: Megaphone,
    name: "Local service brands",
    description: "A natural fit for digital presence, campaign strategy, websites, search, and lead generation.",
  },
];

export const servicesWork = [
  {
    icon: Users,
    title: "Dedicated specialists",
    description: "The team covers creative, technical, media, content, ads, and social disciplines.",
  },
  {
    icon: FileText,
    title: "Transparent reporting",
    description: "Clients receive regular updates so performance is visible and decisions are easier.",
  },
  {
    icon: Workflow,
    title: "Tailored execution",
    description: "The profile emphasizes strategies shaped around each client's unique needs.",
  },
  {
    icon: LineChart,
    title: "Growth orientation",
    description: "Services are framed around digital presence, business growth, conversion, and retention.",
  },
];
