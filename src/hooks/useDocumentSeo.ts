import { useEffect } from "react";

import type { SeoMeta } from "@/types/seo";

const JSON_LD_ID = "organization-json-ld";

function setMeta(selector: string, attribute: "content" | "href", value: string) {
  const element = document.head.querySelector(selector);

  if (element) {
    element.setAttribute(attribute, value);
  }
}

export function useDocumentSeo(meta: SeoMeta) {
  useEffect(() => {
    document.title = meta.title;
    setMeta("meta[name='description']", "content", meta.description);
    setMeta("link[rel='canonical']", "href", meta.canonical);
    setMeta("meta[property='og:title']", "content", meta.title);
    setMeta("meta[property='og:description']", "content", meta.description);
    setMeta("meta[property='og:url']", "content", meta.canonical);
    setMeta("meta[name='twitter:title']", "content", meta.title);
    setMeta("meta[name='twitter:description']", "content", meta.description);

    const existingSchema = document.getElementById(JSON_LD_ID);
    existingSchema?.remove();

    if (meta.schema) {
      const script = document.createElement("script");
      script.id = JSON_LD_ID;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(meta.schema);
      document.head.appendChild(script);
    }
  }, [meta]);
}
