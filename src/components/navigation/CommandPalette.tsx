import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpToLine,
  Briefcase,
  Copy,
  CornerDownLeft,
  Home,
  Info,
  LayoutGrid,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  RotateCw,
  Search,
  Sparkles,
  Star,
  Sun,
  Users,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent, ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";

import { companyProfile } from "@/data/companyProfile";
import { processSteps, whyChooseUs } from "@/data/aboutContent";
import { portfolioProjects } from "@/data/portfolioContent";
import { services } from "@/data/servicesContent";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useReturnFocus } from "@/hooks/useReturnFocus";
import {
  projectHref,
  sectionRegistry,
  serviceHref,
  toHref,
} from "@/lib/navigation/sectionRegistry";
import { showToast } from "@/lib/toast";
import { routes } from "@/routes/paths";

/** Extra search synonyms/abbreviations so misspell-ish queries still hit. */
const serviceSynonyms: Record<string, string> = {
  branding: "logo identity brand design visual guidelines",
  "social-media-marketing": "smm instagram facebook social posts community",
  "website-design-development": "web site website development frontend landing",
  seo: "search engine optimization ranking google organic traffic serp",
  "digital-menus": "qr menu menus restaurant ordering",
  "email-marketing": "newsletter email campaign automation crm",
  "google-ads-management": "ppc adwords sem paid ads campaigns google ads",
  "mobile-app-design-development": "app apps ios android mobile application",
  "animated-explainer-videos": "animation animated explainer motion video",
  "photo-videography": "photo photography video videography media shoot production",
};

type CommandItem = {
  id: string;
  label: string;
  group: string;
  icon: LucideIcon;
  keywords: string;
  run: () => void;
};

type CommandGroup = { title: string; items: CommandItem[] };

/** Subsequence fuzzy score — higher is a better match, null means no match. */
function fuzzyScore(haystack: string, query: string): number | null {
  if (!query) return 0;
  const text = haystack.toLowerCase();
  const q = query.toLowerCase();
  let cursor = 0;
  let score = 0;
  let streak = 0;
  for (const ch of q) {
    const index = text.indexOf(ch, cursor);
    if (index === -1) return null;
    streak = index === cursor ? streak + 1 : 0;
    score += 1 + streak - index * 0.01;
    cursor = index + 1;
  }
  return score;
}

/** Highlight the first contiguous match of the query (safe, text-only). */
function highlight(label: string, query: string): ReactNode {
  const q = query.trim();
  if (!q) return label;
  const index = label.toLowerCase().indexOf(q.toLowerCase());
  if (index === -1) return label;
  return (
    <>
      {label.slice(0, index)}
      <mark className="cmdk-mark">{label.slice(index, index + q.length)}</mark>
      {label.slice(index + q.length)}
    </>
  );
}

type CommandItemLike = { label: string; keywords: string };

/**
 * Priority ranking: exact → starts-with → contains → keyword contains → fuzzy
 * subsequence. Higher is better; null means no match. This is what makes "seo"
 * surface "Search Engine Optimization (SEO)" above looser fuzzy hits.
 */
function rankItem(item: CommandItemLike, query: string): number | null {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  const label = item.label.toLowerCase();
  const haystack = `${item.label} ${item.keywords}`.toLowerCase();

  if (label === q) return 10_000;
  if (label.startsWith(q)) return 8_000 - label.length;
  const labelIndex = label.indexOf(q);
  if (labelIndex !== -1) return 6_000 - labelIndex;
  if (haystack.includes(q)) return 4_000 - haystack.indexOf(q);

  const fuzzy = fuzzyScore(haystack, q);
  return fuzzy === null ? null : 1_000 + fuzzy;
}

type CommandPaletteProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Controlled command palette. The lightweight `CommandPaletteHost` owns the
 * open state + ⌘K listener and lazy-loads this module on first invocation, so
 * the palette code + services data stay out of the initial bundle.
 */
export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const reduce = useReducedMotion();
  const navigate = useNavigate();
  const { resolvedTheme, setTheme } = useTheme();
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useBodyScrollLock(open);
  useReturnFocus(open);
  useFocusTrap(panelRef, open, onClose);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      // Focus the search field immediately so users can type on open.
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: string) => () => {
      onClose();
      void navigate(path);
    };
    const openSelf = (href: string) => () => {
      onClose();
      window.location.href = href;
    };
    const openExternal = (href: string) => () => {
      onClose();
      window.open(href, "_blank", "noopener,noreferrer");
    };
    const copy = (value: string, label: string) => () => {
      onClose();
      navigator.clipboard
        ?.writeText(value)
        .then(() => showToast(`${label} copied to clipboard`))
        .catch(() => showToast(`Couldn't copy ${label.toLowerCase()}`));
    };

    const { email, phone } = companyProfile.contact;
    const phoneDigits = phone.replace(/[^\d]/g, "");

    const pages: CommandItem[] = [
      { id: "p-home", label: "Home", group: "Pages", icon: Home, keywords: "start landing main", run: go(routes.home) },
      { id: "p-about", label: "About", group: "Pages", icon: Info, keywords: "story agency company who we are", run: go(routes.about) },
      { id: "p-services", label: "Services", group: "Pages", icon: LayoutGrid, keywords: "capabilities offerings what we do", run: go(routes.services) },
      { id: "p-portfolio", label: "Portfolio", group: "Pages", icon: Briefcase, keywords: "work projects proof case studies", run: go(routes.portfolio) },
      { id: "p-testimonials", label: "Testimonials", group: "Pages", icon: Star, keywords: "reviews trust clients feedback google", run: go(toHref(sectionRegistry.testimonials)) },
      { id: "p-team", label: "Team", group: "Pages", icon: Users, keywords: "people staff members crew", run: go(toHref(sectionRegistry.team)) },
      { id: "p-contact", label: "Contact", group: "Pages", icon: Mail, keywords: "reach talk enquiry get in touch", run: go(routes.contact) },
    ];

    const sectionDefs: Array<{ key: keyof typeof sectionRegistry; label: string; icon: LucideIcon; keywords: string }> = [
      { key: "why-choose-us", label: "Why choose us", icon: Sparkles, keywords: "reasons benefits advantages differentiators" },
      { key: "agency-process", label: "Our process", icon: Workflow, keywords: "how we work steps method timeline" },
      { key: "company-story", label: "Company story", icon: Info, keywords: "history journey origin about" },
      { key: "core-values", label: "Core values", icon: Sparkles, keywords: "values principles culture" },
      { key: "achievements", label: "Achievements", icon: Star, keywords: "stats numbers results milestones" },
      { key: "service-explorer", label: "Service explorer", icon: LayoutGrid, keywords: "interactive services capabilities detail" },
      { key: "featured-services", label: "Featured services", icon: LayoutGrid, keywords: "top services highlighted" },
      { key: "industries", label: "Industries", icon: Briefcase, keywords: "sectors verticals markets" },
      { key: "portfolio-grid", label: "Project grid", icon: Briefcase, keywords: "filter projects work portfolio" },
      { key: "featured-projects", label: "Featured projects", icon: Briefcase, keywords: "highlighted work proof" },
      { key: "technology", label: "Technology stack", icon: Workflow, keywords: "tools platforms tech" },
      { key: "google-reviews", label: "Google reviews", icon: Star, keywords: "rating reviews 5 star testimonials" },
      { key: "faq", label: "FAQ", icon: Info, keywords: "questions answers help support" },
      { key: "office", label: "Office & location", icon: MapPin, keywords: "map address directions dubai studio location" },
      { key: "newsletter", label: "Newsletter", icon: Mail, keywords: "subscribe updates email notify" },
    ];
    const sectionItems: CommandItem[] = sectionDefs.map((def) => ({
      id: `sec-${def.key}`,
      label: def.label,
      group: "Sections",
      icon: def.icon,
      keywords: def.keywords,
      run: go(toHref(sectionRegistry[def.key])),
    }));

    const serviceItems: CommandItem[] = services.map((service) => ({
      id: `s-${service.id}`,
      label: service.title,
      group: "Services",
      icon: service.icon,
      keywords: `${service.shortTitle} ${serviceSynonyms[service.id] ?? ""} ${service.description}`,
      run: go(serviceHref(service.id)),
    }));

    const projectItems: CommandItem[] = portfolioProjects.map((project) => ({
      id: `proj-${project.id}`,
      label: project.title,
      group: "Portfolio",
      icon: Briefcase,
      keywords: `${project.industry} ${project.client} ${project.services.join(" ")} case study proof`,
      run: go(projectHref(project.id)),
    }));

    const processItems: CommandItem[] = processSteps.map((step, index) => ({
      id: `proc-${index}`,
      label: step.title,
      group: "Process",
      icon: step.icon,
      keywords: `process step ${step.step} ${step.description}`,
      run: go(toHref(sectionRegistry["agency-process"])),
    }));

    const whyItems: CommandItem[] = whyChooseUs.map((reason, index) => ({
      id: `why-${index}`,
      label: reason.title,
      group: "Why choose us",
      icon: reason.icon,
      keywords: `why choose us reason benefit ${reason.description}`,
      run: go(toHref(sectionRegistry["why-choose-us"])),
    }));

    const contact: CommandItem[] = [
      { id: "c-book", label: "Book a growth call", group: "Contact", icon: Phone, keywords: "consultation meeting schedule appointment", run: go(toHref(sectionRegistry["contact-hero"])) },
      { id: "c-call", label: "Call the studio", group: "Contact", icon: Phone, keywords: `phone dial ${phone}`, run: openSelf(`tel:${phoneDigits}`) },
      { id: "c-email", label: "Email the studio", group: "Contact", icon: Mail, keywords: `mail message ${email}`, run: openSelf(`mailto:${email}`) },
      { id: "c-whatsapp", label: "Message on WhatsApp", group: "Contact", icon: MessageCircle, keywords: "whatsapp chat wa message text", run: openExternal(`https://wa.me/${phoneDigits}`) },
      { id: "c-copy-email", label: "Copy email address", group: "Contact", icon: Copy, keywords: "clipboard email copy", run: copy(email, "Email") },
      { id: "c-copy-phone", label: "Copy phone number", group: "Contact", icon: Copy, keywords: "clipboard phone copy number", run: copy(phone, "Phone number") },
    ];

    const actions: CommandItem[] = [
      {
        id: "a-theme",
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Actions",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        keywords: "theme dark light mode toggle appearance color scheme",
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          onClose();
        },
      },
      {
        id: "a-top",
        label: "Scroll to top",
        group: "Actions",
        icon: ArrowUpToLine,
        keywords: "top up beginning start scroll",
        run: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        },
      },
      {
        id: "a-reload",
        label: "Reload page",
        group: "Actions",
        icon: RotateCw,
        keywords: "refresh reload restart",
        run: () => {
          onClose();
          window.location.reload();
        },
      },
    ];

    return [
      ...pages,
      ...sectionItems,
      ...serviceItems,
      ...projectItems,
      ...processItems,
      ...whyItems,
      ...contact,
      ...actions,
    ];
  }, [onClose, navigate, resolvedTheme, setTheme, reduce]);

  const groups = useMemo<CommandGroup[]>(() => {
    // When searching, show one flat list ordered purely by relevance score so
    // the best match is always first (exact → starts-with → contains → fuzzy).
    if (query.trim()) {
      const ranked = items
        .map((item) => ({ item, score: rankItem(item, query) }))
        .filter((entry): entry is { item: CommandItem; score: number } => entry.score !== null)
        .sort((a, b) => b.score - a.score)
        .map((entry) => entry.item);
      return ranked.length ? [{ title: "Results", items: ranked }] : [];
    }

    // Idle: group by category in a curated order for browsing.
    const byGroup = new Map<string, CommandItem[]>();
    for (const item of items) {
      const list = byGroup.get(item.group) ?? [];
      list.push(item);
      byGroup.set(item.group, list);
    }
    const order = ["Pages", "Sections", "Services", "Portfolio", "Process", "Why choose us", "Contact", "Actions"];
    return order
      .map((title) => ({ title, items: byGroup.get(title) ?? [] }))
      .filter((group) => group.items.length > 0);
  }, [items, query]);

  const flat = useMemo(() => groups.flatMap((group) => group.items), [groups]);

  useEffect(() => {
    setActiveIndex((current) => (current >= flat.length ? 0 : current));
  }, [flat.length]);

  const runActive = useCallback(() => {
    flat[activeIndex]?.run();
  }, [activeIndex, flat]);

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % Math.max(flat.length, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + flat.length) % Math.max(flat.length, 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(Math.max(flat.length - 1, 0));
    } else if (event.key === "PageDown") {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 5, Math.max(flat.length - 1, 0)));
    } else if (event.key === "PageUp") {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 5, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runActive();
    }
  };

  // Keep the active option scrolled into view.
  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`);
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const overlay = reduce ? { duration: 0.12 } : { duration: 0.2 };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={overlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            className="cmdk-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            transition={overlay}
          >
            <div className="cmdk-input-row">
              <Search aria-hidden className="size-5" />
              <input
                ref={inputRef}
                className="cmdk-input"
                type="text"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={flat[activeIndex] ? `cmdk-opt-${flat[activeIndex].id}` : undefined}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder="Search pages, services or actions…"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
              />
              <kbd className="cmdk-esc">Esc</kbd>
            </div>

            <div className="cmdk-list" id="cmdk-list" role="listbox" aria-label="Results" ref={listRef}>
              {flat.length === 0 ? (
                <p className="cmdk-empty">No results for “{query}”.</p>
              ) : (
                groups.map((group) => (
                  <Fragment key={group.title}>
                    <p className="cmdk-group-title">{group.title}</p>
                    {group.items.map((item) => {
                      const index = flat.indexOf(item);
                      const isActive = index === activeIndex;
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.id}
                          id={`cmdk-opt-${item.id}`}
                          data-index={index}
                          role="option"
                          aria-selected={isActive}
                          className={isActive ? "cmdk-item cmdk-item-active" : "cmdk-item"}
                          onMouseMove={() => setActiveIndex(index)}
                          onClick={() => item.run()}
                        >
                          <span className="cmdk-item-icon">
                            <Icon aria-hidden className="size-4" />
                          </span>
                          <span className="cmdk-item-label">{highlight(item.label, query)}</span>
                          <span className="cmdk-item-group">{item.group}</span>
                        </div>
                      );
                    })}
                  </Fragment>
                ))
              )}
            </div>

            <div className="cmdk-footer">
              <span>
                <kbd className="cmdk-kbd">↑</kbd>
                <kbd className="cmdk-kbd">↓</kbd> navigate
              </span>
              <span>
                <kbd className="cmdk-kbd">
                  <CornerDownLeft aria-hidden className="size-3" />
                </kbd>{" "}
                select
              </span>
              <span>
                <kbd className="cmdk-kbd">Esc</kbd> close
              </span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
