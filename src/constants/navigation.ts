import type { FooterGroup, NavItem } from "@/types/navigation";
import { externalLinks } from "@/config/external-links";

export const primaryNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Support", href: "/support" },
  { label: "Login", href: externalLinks.webApp },
];

export const footerNavigation: FooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Pricing", href: "/pricing" },
      { label: "Support", href: "/support" },
      { label: "Support FAQs", href: "/support/faq" },
      { label: "Login", href: externalLinks.webApp },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Data Deletion", href: "/data-deletion" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Acceptable Use", href: "/acceptable-use" },
      { label: "Security", href: "/security" },
    ],
  },
];

export const legalNavigation = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Data Deletion", href: "/data-deletion" },
  { label: "Legal Center", href: "/legal" },
];
