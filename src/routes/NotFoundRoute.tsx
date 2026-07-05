import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

import { Reveal } from "@/components/shared/Reveal";
import { Button } from "@/components/ui/Button";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildSeoMeta } from "@/lib/seo/metadata";
import { routes } from "@/routes/paths";

const seo = buildSeoMeta({
  title: "Page Not Found | Allianze Media",
  description:
    "The page you requested could not be found. Return to Allianze Media’s homepage, services, or contact page.",
  path: "/404",
});

export function NotFoundRoute() {
  useDocumentSeo(seo);

  return (
    <main className="not-found-page" id="main-content" aria-labelledby="not-found-title">
      <Reveal className="not-found-card">
        <span>404</span>
        <h1 className="text-display" id="not-found-title">
          This page drifted off-campaign.
        </h1>
        <p>
          The route does not exist yet. Head back home or start a project inquiry with the
          Allianze Media team.
        </p>
        <div>
          <Button asChild>
            <Link to={routes.home}>
              <Home aria-hidden className="size-4" />
              Back home
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link to={routes.contact}>
              <ArrowLeft aria-hidden className="size-4" />
              Contact team
            </Link>
          </Button>
        </div>
      </Reveal>
    </main>
  );
}
