import { helpFaqs, helpGuides } from "@/data/help-content";
import type { SupportCategory } from "@/types/support";

const definitions: Omit<SupportCategory, "articleCount" | "topics">[] = [
  { slug: "getting-started", title: "Getting Started", description: "Create your account and learn the essentials of ProfitFlow." },
  { slug: "business-setup", title: "Business Setup", description: "Edit business details and understand branches." },
  { slug: "inventory", title: "Inventory Management", description: "Add products, photos and stock, and understand low-stock alerts." },
  { slug: "sales", title: "Sales", description: "Make sales, including credit sales, and review previous sales." },
  { slug: "customers", title: "Customers & Credit", description: "Add customers and record payments against outstanding balances." },
  { slug: "suppliers", title: "Suppliers", description: "Add suppliers and keep purchasing details organized." },
  { slug: "expenses", title: "Expenses", description: "Record expenses and see how they affect profit." },
  { slug: "employees", title: "Employees & Permissions", description: "Add employees and control what each role can access." },
  { slug: "reports", title: "Reports & Dashboard", description: "Read the Dashboard and the reports available in the app." },
  { slug: "targets", title: "Targets", description: "Track your business targets on the Dashboard." },
  { slug: "subscriptions", title: "Subscriptions & Billing", description: "Understand the free trial, plans and subscription status." },
  { slug: "account", title: "Account & Security", description: "Sign in and out, and employee login." },
  { slug: "help-and-support", title: "Help & Support", description: "Contact ProfitFlow support and follow up on a request." },
];

export const supportCategories: SupportCategory[] = definitions
  .map((category) => ({
    ...category,
    articleCount:
      helpGuides.filter((item) => item.category === category.slug).length +
      helpFaqs.filter((item) => item.category === category.slug).length,
    topics: helpGuides.filter((item) => item.category === category.slug).map((item) => item.title),
  }))
  .filter((category) => category.articleCount > 0);

export const getSupportCategory = (slug: string) => supportCategories.find((category) => category.slug === slug);
