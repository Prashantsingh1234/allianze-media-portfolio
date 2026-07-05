import { Home, RotateCcw } from "lucide-react";
import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";

import { Button } from "@/components/ui/Button";
import { logger } from "@/lib/logger";
import { routes } from "@/routes/paths";

/**
 * Branded route error boundary. React Router renders this whenever a route (or
 * any descendant during render) throws or a loader rejects, so the app never
 * shows a white screen. Offers a retry (hard reload) and a route home.
 */
export function RouteError() {
  const error = useRouteError();
  const status = isRouteErrorResponse(error) ? error.status : null;

  const title = status === 404 ? "This page drifted off-campaign." : "Something went sideways.";
  const detail = status
    ? `Error ${status}. The page could not be loaded.`
    : "An unexpected error interrupted this page. You can retry, or head back home.";

  if (error instanceof Error) {
    logger.error("Route render error", error);
  }

  return (
    <main className="not-found-page" id="main-content" aria-labelledby="route-error-title">
      <div className="not-found-card">
        <span aria-hidden>{status ?? "!"}</span>
        <h1 className="text-display" id="route-error-title">
          {title}
        </h1>
        <p>{detail}</p>
        <div>
          <Button onClick={() => window.location.reload()} type="button">
            <RotateCcw aria-hidden className="size-4" />
            Try again
          </Button>
          <Button asChild variant="secondary">
            <Link to={routes.home}>
              <Home aria-hidden className="size-4" />
              Back home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
