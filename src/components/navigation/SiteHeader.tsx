import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { primaryNavigation } from "@/constants/navigation";
import { companyProfile } from "@/data/companyProfile";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { useReturnFocus } from "@/hooks/useReturnFocus";
import { useScrollPast } from "@/hooks/useScrollPosition";
import { routes } from "@/routes/paths";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useScrollPast(16);
  const location = useLocation();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const isMac =
    typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  useBodyScrollLock(isMenuOpen);
  useReturnFocus(isMenuOpen);
  useFocusTrap(drawerRef, isMenuOpen, closeMenu);

  return (
    <header className={isScrolled ? "site-header site-header-solid" : "site-header"}>
      <Container className="site-header-inner flex items-center justify-between gap-4">
        <Link
          to={routes.home}
          className="logo-link"
          aria-label={`${companyProfile.name} home`}
          onClick={closeMenu}
        >
          <span aria-hidden className="logo-sigil">
            AM
          </span>
          <span>{companyProfile.name}</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {primaryNavigation.map((item) => (
            <NavLink
              className={({ isActive }) => (isActive ? "nav-link nav-link-active" : "nav-link")}
              key={item.href}
              to={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            aria-label="Open command palette"
            className="cmdk-trigger hidden lg:inline-flex"
            onClick={() => window.dispatchEvent(new CustomEvent("command-palette:open"))}
            type="button"
          >
            <Search aria-hidden className="size-4" />
            <span>Search</span>
            <kbd>{isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          <ThemeToggle />
          <div className="hidden lg:block">
            <Magnetic>
              <Button asChild data-cursor="button">
                <a href={`mailto:${companyProfile.contact.email}`}>
                  Book a Growth Call
                  <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </Button>
            </Magnetic>
          </div>
          <Button
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden"
            onClick={() => setIsMenuOpen((current) => !current)}
            size="icon"
            type="button"
            variant="secondary"
          >
            {isMenuOpen ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </Button>
        </div>
      </Container>

      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="mobile-drawer"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div
              animate={{ y: 0, opacity: 1 }}
              aria-modal="true"
              className="mobile-drawer-panel"
              exit={{ y: -18, opacity: 0 }}
              initial={{ y: -18, opacity: 0 }}
              ref={drawerRef}
              role="dialog"
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between gap-4">
                <Link to={routes.home} className="logo-link" onClick={closeMenu}>
                  <span aria-hidden className="logo-sigil">
                    AM
                  </span>
                  <span>{companyProfile.name}</span>
                </Link>
                <Button aria-label="Close navigation menu" onClick={closeMenu} size="icon" variant="ghost">
                  <X aria-hidden className="size-5" />
                </Button>
              </div>
              <nav aria-label="Mobile navigation" className="mt-12 grid gap-3">
                {primaryNavigation.map((item, index) => (
                  <motion.div
                    animate={{ opacity: 1, x: 0 }}
                    initial={{ opacity: 0, x: -12 }}
                    key={item.href}
                    transition={{ delay: 0.08 + index * 0.04, duration: 0.28 }}
                  >
                    <Link
                      aria-current={location.pathname === item.href ? "page" : undefined}
                      className="mobile-nav-link"
                      onClick={closeMenu}
                      to={item.href}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight aria-hidden className="size-5" />
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <Button asChild className="mt-10 w-full">
                <a href={`mailto:${companyProfile.contact.email}`} onClick={closeMenu}>
                  Book a Growth Call
                </a>
              </Button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
