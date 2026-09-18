import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ProfitFlow",
    short_name: "ProfitFlow",
    description: "Business management software for modern commerce.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#5b5bd6",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/assets/logo/profitflow-icon-manifest.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
