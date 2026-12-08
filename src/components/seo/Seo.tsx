import { useEffect } from "react";
import { BRAND_NAME } from "@/config/business";
import { canonicalUrl } from "@/lib/seo";

interface SeoProps {
  /** Full document title. */
  title: string;
  /** Meta description (aim for 120–160 characters). */
  description: string;
  /** Route path, e.g. "/pricing". Used to build the canonical URL. */
  path: string;
  /** Robots directive. Defaults to "index, follow". */
  robots?: string;
}

const upsertMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

/**
 * Sets per-page title, description, canonical URL, robots and Open Graph tags.
 * Uses plain DOM updates so no extra dependency is needed.
 */
const Seo = ({ title, description, path, robots = "index, follow" }: SeoProps) => {
  useEffect(() => {
    const url = canonicalUrl(path);
    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robots);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:site_name", BRAND_NAME);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertCanonical(url);
  }, [title, description, path, robots]);

  return null;
};

export default Seo;
