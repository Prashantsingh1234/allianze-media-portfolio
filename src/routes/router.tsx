import { createBrowserRouter } from "react-router-dom";

import { ShellLayout } from "@/components/layout/ShellLayout";
import { RouteError } from "@/routes/RouteError";
import { routes } from "@/routes/paths";

export const router = createBrowserRouter([
  {
    element: <ShellLayout />,
    errorElement: <RouteError />,
    children: [
      {
        path: routes.home,
        lazy: async () => {
          const { HomeRoute } = await import("@/routes/HomeRoute");
          return { Component: HomeRoute };
        },
      },
      {
        path: routes.about,
        lazy: async () => {
          const { AboutRoute } = await import("@/routes/AboutRoute");
          return { Component: AboutRoute };
        },
      },
      {
        path: routes.services,
        lazy: async () => {
          const { ServicesRoute } = await import("@/routes/ServicesRoute");
          return { Component: ServicesRoute };
        },
      },
      {
        path: routes.portfolio,
        lazy: async () => {
          const { PortfolioRoute } = await import("@/routes/PortfolioRoute");
          return { Component: PortfolioRoute };
        },
      },
      {
        path: routes.caseStudies,
        lazy: async () => {
          const { PortfolioRoute } = await import("@/routes/PortfolioRoute");
          return { Component: PortfolioRoute };
        },
      },
      {
        path: routes.testimonials,
        lazy: async () => {
          const { TrustRoute } = await import("@/routes/TrustRoute");
          return { Component: TrustRoute };
        },
      },
      {
        path: routes.team,
        lazy: async () => {
          const { TrustRoute } = await import("@/routes/TrustRoute");
          return { Component: TrustRoute };
        },
      },
      {
        path: routes.contact,
        lazy: async () => {
          const { ContactRoute } = await import("@/routes/ContactRoute");
          return { Component: ContactRoute };
        },
      },
      {
        path: routes.privacy,
        lazy: async () => {
          const { LegalRoute } = await import("@/routes/LegalRoute");
          return { Component: () => <LegalRoute page="privacy" /> };
        },
      },
      {
        path: routes.terms,
        lazy: async () => {
          const { LegalRoute } = await import("@/routes/LegalRoute");
          return { Component: () => <LegalRoute page="terms" /> };
        },
      },
      {
        path: routes.blog,
        lazy: async () => {
          const { BlogRoute } = await import("@/routes/BlogRoute");
          return { Component: BlogRoute };
        },
      },
      {
        path: "*",
        lazy: async () => {
          const { NotFoundRoute } = await import("@/routes/NotFoundRoute");
          return { Component: NotFoundRoute };
        },
      },
    ],
  },
]);
