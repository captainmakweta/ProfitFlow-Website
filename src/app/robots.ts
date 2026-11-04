import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/auth/", "/login", "/register", "/forgot-password", "/reset-password", "/verify-email", "/email-sent", "/session-expired", "/account-locked", "/sw/login", "/sw/register", "/sw/forgot-password", "/sw/reset-password", "/sw/verify-email", "/sw/email-sent", "/sw/session-expired", "/sw/account-locked", "/sw/auth/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
