/**
 * TypeScript mirror of the core design tokens defined in globals.css
 * ("Editorial Atelier" — warm limestone + brass). CSS variables remain the
 * runtime source of truth; this mirror is for JS-side references.
 */
export const designTokens = {
  color: {
    brass: "#7E5C1C",
    brassDark: "#D6A85A",
    ink: "#181612",
    ivory: "#F6F3EC",
    obsidian: "#14110C",
  },
  radius: {
    sm: "0.375rem",
    md: "0.5rem",
    lg: "0.75rem",
    xl: "1.25rem",
    pill: "999px",
  },
  container: {
    max: "78rem",
  },
  transition: {
    fast: "160ms ease",
    base: "240ms ease",
    slow: "420ms ease",
    xslow: "720ms ease",
  },
  ease: {
    premium: "cubic-bezier(0.22, 1, 0.36, 1)",
    out: "cubic-bezier(0.16, 1, 0.3, 1)",
    spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
  },
  zIndex: {
    header: 50,
    progress: 70,
    overlay: 80,
    modal: 100,
  },
} as const;
