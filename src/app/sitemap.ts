import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";

const routes = [
  "/",
  "/services",
  "/repair",
  "/testimonials",
  "/about",
  "/contact",
  "/faq",
  "/privacy-policy",
  "/terms-and-conditions",
  "/warranty-policy",
  "/news-and-offers",
  "/careers",
  "/partner-with-us",
  "/refer-and-earn"
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${siteConfig.canonicalUrl}${r === "/" ? "" : r}`,
    lastModified: now,
    changeFrequency: r === "/" ? "weekly" : "monthly",
    priority: r === "/" ? 1 : 0.6
  }));
}

