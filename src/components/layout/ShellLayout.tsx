import { Suspense } from "react";
import { Outlet } from "react-router-dom";

import { AtmosphereLayer } from "@/components/layout/AtmosphereLayer";
import { BackToTopButton } from "@/components/layout/BackToTopButton";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { FloatingDock } from "@/components/layout/FloatingDock";
import { InitialLoader } from "@/components/layout/InitialLoader";
import { PageTransition } from "@/components/layout/PageTransition";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { CommandPaletteHost } from "@/components/navigation/CommandPaletteHost";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Skeleton } from "@/components/ui/Skeleton";
import { useCursorGlow } from "@/hooks/useCursorGlow";
import { useSectionScroll } from "@/hooks/useSectionScroll";

function RouteFallback() {
  return (
    <main aria-label="Loading page" className="route-fallback" id="main-content">
      <div>
        <Skeleton className="h-5 w-40" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-6 w-10/12" />
        <Skeleton className="h-6 w-8/12" />
      </div>
    </main>
  );
}

export function ShellLayout() {
  useSectionScroll();
  useCursorGlow();

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground antialiased">
      <AtmosphereLayer />
      <CustomCursor />
      <CommandPaletteHost />
      <InitialLoader />
      <ScrollProgress />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <SiteHeader />
      <PageTransition>
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </PageTransition>
      <SiteFooter />
      <FloatingDock />
      <BackToTopButton />
    </div>
  );
}
