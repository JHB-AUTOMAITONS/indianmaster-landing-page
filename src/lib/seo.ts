import { SITE_URL } from "@/config/business";

/** Absolute canonical URL for a route path. */
export const canonicalUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
