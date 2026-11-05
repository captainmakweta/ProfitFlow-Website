import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Permanent HTTP redirect for the legacy privacy URL, so links and app-store
  // reviewers land on the canonical page without a client-side refresh.
  async redirects() {
    return [
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/:locale(sw|en)/privacy-policy", destination: "/:locale/privacy", permanent: true },
    ];
  },
};

export default withNextIntl(nextConfig);
