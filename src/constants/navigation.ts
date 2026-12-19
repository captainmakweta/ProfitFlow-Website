import type { FooterGroup, NavItem } from "@/types/navigation";
import { externalLinks } from "@/config/external-links";

export const primaryNavigation: NavItem[] = [
  { labelKey: "features", href: "/features" },
  { labelKey: "pricing", href: "/pricing" },
  { labelKey: "about", href: "/about" },
  { labelKey: "contact", href: "/contact" },
  { labelKey: "support", href: "/support" },
  { labelKey: "login", href: externalLinks.webApp },
];

export const footerNavigation: FooterGroup[] = [
  {
    titleKey: "product",
    links: [
      { labelKey: "features", href: "/features" },
      { labelKey: "pricing", href: "/pricing" },
      { labelKey: "support", href: "/support" },
      { labelKey: "supportFaqs", href: "/support/faq" },
      { labelKey: "login", href: externalLinks.webApp },
    ],
  },
  {
    titleKey: "company",
    links: [
      { labelKey: "about", href: "/about" },
      { labelKey: "contact", href: "/contact" },
    ],
  },
  {
    titleKey: "legal",
    links: [
      { labelKey: "privacyPolicy", href: "/privacy" },
      { labelKey: "terms", href: "/terms" },
      { labelKey: "dataDeletion", href: "/data-deletion" },
      { labelKey: "cookies", href: "/cookies" },
      { labelKey: "acceptableUse", href: "/acceptable-use" },
      { labelKey: "security", href: "/security" },
      { labelKey: "legalCenter", href: "/legal" },
    ],
  },
];
