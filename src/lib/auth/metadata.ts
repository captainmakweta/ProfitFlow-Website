import type { Metadata } from "next";

export function authMetadata(title: string, description: string): Metadata {
  return { title: `${title} | ProfitFlow`, description, robots: { index: false, follow: false } };
}
