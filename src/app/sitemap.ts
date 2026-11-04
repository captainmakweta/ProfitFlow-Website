import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

const routes = ["", "/about", "/features", "/pricing", "/contact", "/support", "/support/faq", "/legal", "/privacy", "/terms", "/data-deletion", "/cookies", "/security", "/acceptable-use"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-04");
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/features" || route === "/pricing" ? 0.9 : 0.7,
  }));
}
