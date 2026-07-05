import { Suspense, lazy, useEffect, useState } from "react";

const CommandPalette = lazy(() =>
  import("@/components/navigation/CommandPalette").then((module) => ({
    default: module.CommandPalette,
  })),
);

/**
 * Tiny always-mounted host: owns the ⌘K/Ctrl+K shortcut and the open state, but
 * carries no heavy imports itself. The actual palette (Framer Motion + services
 * data + icons) is lazy-loaded only on first invocation, keeping it out of the
 * initial bundle.
 */
export function CommandPaletteHost() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isTyping = (target: EventTarget | null) => {
      const el = target as HTMLElement | null;
      if (!el) return false;
      const tag = el.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
    };

    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setMounted(true);
        setOpen((current) => !current);
        return;
      }
      // "/" is a fast-open shortcut, but never while the user is typing.
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !isTyping(event.target)) {
        event.preventDefault();
        setMounted(true);
        setOpen(true);
      }
    };
    const onOpen = () => {
      setMounted(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("command-palette:open", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("command-palette:open", onOpen);
    };
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Suspense fallback={null}>
      <CommandPalette open={open} onClose={() => setOpen(false)} />
    </Suspense>
  );
}
