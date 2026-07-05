import { LegalPage } from "@/components/legal/LegalPage";
import { legalPages } from "@/data/contactContent";
import { useDocumentSeo } from "@/hooks/useDocumentSeo";
import { buildSeoMeta } from "@/lib/seo/metadata";
import { routes } from "@/routes/paths";

type LegalRouteProps = {
  page: "privacy" | "terms";
};

export function LegalRoute({ page }: LegalRouteProps) {
  const content = legalPages[page];
  const path = page === "privacy" ? routes.privacy : routes.terms;

  useDocumentSeo(
    buildSeoMeta({
      title: `${content.title} | Allianze Media`,
      description: content.description,
      path,
    }),
  );

  return <LegalPage {...content} />;
}
