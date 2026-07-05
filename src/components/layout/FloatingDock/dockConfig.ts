import { Facebook, Instagram, Linkedin, Mail, MessageCircle, Phone, Twitter } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { companyProfile } from "@/data/companyProfile";

export type DockItem = {
  id: string;
  /** Tooltip + accessible label. */
  title: string;
  icon: LucideIcon;
  /** Destination. `null` = channel not verified yet → item is hidden. */
  href: string | null;
  /** Opens in a new tab with rel="noopener noreferrer". */
  external?: boolean;
  /** Analytics event name fired on click. */
  analytics: string;
};

const { email, phone } = companyProfile.contact;
const phoneDigits = phone.replace(/[^\d]/g, "");

/**
 * Data-driven dock configuration — the single place channels live. Social URLs
 * are intentionally `null`: the company profile records that official social
 * links must be verified before use, so they stay hidden (no invented links).
 * Drop a real URL in here and the channel appears automatically, in order.
 */
export const dockItems: DockItem[] = [
  { id: "linkedin", title: "LinkedIn", icon: Linkedin, href: null, external: true, analytics: "dock_linkedin_click" },
  { id: "instagram", title: "Instagram", icon: Instagram, href: null, external: true, analytics: "dock_instagram_click" },
  { id: "twitter", title: "X (Twitter)", icon: Twitter, href: null, external: true, analytics: "dock_twitter_click" },
  { id: "facebook", title: "Facebook", icon: Facebook, href: null, external: true, analytics: "dock_facebook_click" },
  { id: "email", title: "Email", icon: Mail, href: `mailto:${email}`, analytics: "dock_email_click" },
  { id: "whatsapp", title: "WhatsApp", icon: MessageCircle, href: `https://wa.me/${phoneDigits}`, external: true, analytics: "dock_whatsapp_click" },
  { id: "phone", title: "Call", icon: Phone, href: `tel:${phoneDigits}`, analytics: "dock_phone_click" },
];

/** Only channels with a verified destination are rendered. */
export const activeDockItems: Array<DockItem & { href: string }> = dockItems.filter(
  (item): item is DockItem & { href: string } => Boolean(item.href),
);
