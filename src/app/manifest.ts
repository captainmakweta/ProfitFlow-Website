import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ProfitFlow",
    short_name: "ProfitFlow",
    description: "Sales, stock, debts and expenses for shops and wholesale businesses.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#15803d",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/assets/logo/profitflow-icon-manifest.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
