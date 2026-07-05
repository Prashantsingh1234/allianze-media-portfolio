import { companyProfile } from "@/data/companyProfile";
import { routes } from "@/routes/paths";

export const contactContent = {
  eyebrow: "Let's build momentum",
  title: "Tell us where growth should go next.",
  highlight: "We'll shape the path.",
  description:
    "Share your goals, current challenges, and the channels you want to improve. Allianze Media will respond with a practical next step using the verified contact channels below.",
  trustPoints: [
    "Dubai-based digital marketing agency",
    "Human-centered campaigns and digital experiences",
    "Strategy, creative, development, and performance under one roof",
  ],
  benefits: [
    "Clear discovery before recommendations",
    "Service guidance across brand, web, SEO, ads, content, and media",
    "Future-ready inquiry flow prepared for CRM or email integration",
  ],
  formOptions: {
    services: ["Not sure yet", ...companyProfile.services],
    budgets: [
      "To be discussed",
      "Below AED 10K",
      "AED 10K - 25K",
      "AED 25K - 50K",
      "AED 50K+",
    ],
    timelines: ["ASAP", "This month", "Next 1-3 months", "Planning ahead"],
  },
} as const;

export const contactMethods = [
  {
    id: "phone",
    label: "Call",
    value: "+971 56 408 1489",
    href: `tel:${companyProfile.contact.phone}`,
    description: "Verified company phone number from the Allianze Media profile.",
    action: "Call now",
    copyValue: "+971 56 408 1489",
  },
  {
    id: "email",
    label: "Email",
    value: companyProfile.contact.email,
    href: `mailto:${companyProfile.contact.email}`,
    description: "Best channel for detailed project briefs, RFPs, and attachments.",
    action: "Send email",
    copyValue: companyProfile.contact.email,
  },
  {
    id: "website",
    label: "Website",
    value: companyProfile.contact.website,
    href: companyProfile.contact.website,
    description: "Verified company website for brand and portfolio reference.",
    action: "Visit site",
    copyValue: companyProfile.contact.website,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: "+971 56 408 1489",
    href: "https://wa.me/971564081489",
    description: "Uses the verified company phone number for a quick WhatsApp message.",
    action: "Open WhatsApp",
    copyValue: "+971 56 408 1489",
  },
  {
    id: "location",
    label: "Office Location",
    value: "Dubai, UAE",
    href: routes.contact,
    description:
      "City is referenced in the company profile. Full street address can be added after verification.",
    action: "View location note",
    copyValue: "Dubai, UAE - full street address available after verification",
  },
  {
    id: "hours",
    label: "Business Hours",
    value: "Not specified",
    href: routes.contact,
    description: "Operating hours can be confirmed directly with the team.",
    action: "Confirm by contact",
    copyValue: "Business hours available after confirmation",
  },
] as const;

export const officeLocation = {
  title: "Dubai-based team, transparent location details",
  description:
    "Allianze Media is positioned as a Dubai-based digital marketing agency. The provided company profile does not include a full street address, map pin, or office hours, so this section keeps the location details transparent rather than inventing specifics.",
  notes: [
    "City: Dubai, UAE",
    "Street address: available after verification",
    "Office hours: available after confirmation",
    "Map embed: ready to connect once a verified address is provided",
  ],
} as const;

export const contactFaqs = [
  {
    question: "What should I include in my project inquiry?",
    answer:
      "Share your business goal, target audience, current channels, desired service, rough timeline, and any existing website or social links. The contact form is structured to capture those basics.",
  },
  {
    question: "Which services can Allianze Media help with?",
    answer:
      "The verified company profile lists branding, social media marketing, website design and development, SEO, digital menus, email marketing, Google Ads management, mobile app design and development, animated explainer videos, and photo and videography.",
  },
  {
    question: "Can I contact the team directly?",
    answer:
      "Yes. The verified contact options are phone at +971 56 408 1489, email at info@allianzemedia.com, and the website at https://www.allianzemedia.com.",
  },
  {
    question: "Is there a confirmed office address?",
    answer:
      "The company profile identifies Allianze Media as Dubai-based, but it does not specify a full street address. The site keeps this transparent rather than inventing a location.",
  },
  {
    question: "Does the form send to a live backend?",
    answer:
      "The production-ready front-end form validates inquiries and shows a success state; CRM, email, or API delivery can be connected after the approved provider is confirmed.",
  },
] as const;

export const newsletterContent = {
  eyebrow: "Growth notes",
  title: "Get practical marketing ideas without the noise.",
  description:
    "Join the growth-notes list for practical strategy prompts. Subscription delivery can be connected once the verified email provider is approved.",
} as const;

export const footerContent = {
  description:
    "Allianze Media helps brands create human-centered digital experiences that attract, engage, and convert the right audience.",
  columns: [
    {
      title: "Company",
      links: [
        { label: "About", href: routes.about },
        { label: "Services", href: routes.services },
        { label: "Portfolio", href: routes.portfolio },
        { label: "Testimonials", href: routes.testimonials },
        { label: "Team", href: routes.team },
      ],
    },
    {
      title: "Services",
      links: companyProfile.services.slice(0, 6).map((service) => ({
        label: service,
        href: routes.services,
      })),
    },
    {
      title: "Resources",
      links: [
        { label: "Case Studies", href: routes.caseStudies },
        { label: "Blog", href: routes.blog },
        { label: "Contact", href: routes.contact },
        { label: "Privacy Policy", href: routes.privacy },
        { label: "Terms", href: routes.terms },
      ],
    },
  ],
  socialNote: "Official social links can be added after client verification.",
} as const;

export const legalPages = {
  privacy: {
    eyebrow: "Privacy Policy",
    title: "Privacy Policy",
    description:
      "This page summarizes the current website privacy position and should be reviewed by counsel before launch.",
    sections: [
      {
        title: "Information currently collected",
        body: "The front-end contact and newsletter forms collect the details entered by a visitor for inquiry handling. A live backend, CRM, analytics policy, or email subscription provider has not been specified in the project materials.",
      },
      {
        title: "Use of information",
        body: "Inquiry information is intended to help Allianze Media understand business goals, recommend relevant services, and respond through verified contact channels.",
      },
      {
        title: "Third-party services",
        body: "No verified third-party processors, analytics platforms, CRM systems, or newsletter providers were supplied in the company profile. Add those details after legal and implementation confirmation.",
      },
      {
        title: "Contact",
        body: `For privacy questions, contact ${companyProfile.contact.email} or call +971 56 408 1489.`,
      },
    ],
  },
  terms: {
    eyebrow: "Terms",
    title: "Terms of Use",
    description:
      "These terms summarize current website use and should be reviewed by counsel before launch.",
    sections: [
      {
        title: "Website use",
        body: "Visitors may use the website to learn about Allianze Media, review service capabilities, and submit project inquiries through the available forms.",
      },
      {
        title: "Service discussions",
        body: "Submitting an inquiry does not create a contract, scope of work, payment obligation, or guaranteed engagement. Final commercial terms should be documented separately by the company.",
      },
      {
        title: "Content accuracy",
        body: "The website uses verified company profile information where available. Location, hours, social links, and formal legal terms should be finalized only after confirmation.",
      },
      {
        title: "Contact",
        body: `For terms-related questions, contact ${companyProfile.contact.email} or call +971 56 408 1489.`,
      },
    ],
  },
} as const;

