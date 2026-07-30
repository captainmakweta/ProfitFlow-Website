import type { SupportArticle } from "@/types/support";

const article = (
  id: string, title: string, description: string, category: string, categorySlug: string,
  keywords: string[], readingTime: number, popular = true,
): SupportArticle => ({
  id, slug: id, title, description, category, categorySlug, keywords, readingTime,
  featured: popular, popular,
  sections: [{ heading: "Overview", body: description }],
  relatedArticleSlugs: [],
});

export const supportArticles: SupportArticle[] = [
  article("create-profitflow-account", "How to create your ProfitFlow account", "Create a secure account and enter your business workspace.", "Getting Started", "getting-started", ["register", "sign up", "account"], 3),
  article("configure-business-profile", "How to configure your business profile", "Add the business details used throughout ProfitFlow.", "Business Setup", "business-setup", ["settings", "business", "profile"], 4),
  article("add-first-product", "How to add your first product", "Create a product record and enter its opening stock.", "Inventory Management", "inventory", ["product", "stock", "inventory"], 4),
  article("record-sale", "How to record a sale", "Add items, confirm payment, and complete a customer sale.", "Sales & Invoices", "sales", ["pos", "checkout", "payment"], 4),
  article("invoices-and-receipts", "Understanding invoices and receipts", "Know when to issue an unpaid invoice and when to provide a completed-payment receipt.", "Sales & Invoices", "sales", ["invoice", "receipt", "payment"], 5),
  article("manage-customer-credit", "How to manage customer credit", "Track credit sales, balances, installments, and payment history.", "Customers & Credit", "customers", ["credit", "customer", "installment"], 5),
  article("employees-permissions", "How to add employees and permissions", "Create employee access and assign appropriate responsibilities.", "Employees & Permissions", "employees", ["staff", "roles", "access"], 4),
  article("view-business-reports", "How to view business reports", "Review sales, inventory, expenses, and profit information.", "Reports & Analytics", "reports", ["analytics", "profit", "reports"], 4),
  article("renew-subscription", "How to renew your subscription", "Review your plan and complete a subscription renewal.", "Subscriptions & Billing", "subscriptions", ["billing", "plan", "payment"], 3),
  article("cloud-synchronization", "How cloud synchronization works", "Understand when ProfitFlow sends device changes to the cloud.", "Troubleshooting", "troubleshooting", ["sync", "cloud", "internet", "offline"], 5),
  article("reset-password", "Resetting your ProfitFlow password", "Request a password reset and troubleshoot a missing reset email.", "Account & Login", "account", ["password", "email", "login"], 4, false),
  article("supplier-records", "Managing supplier records", "Keep supplier contact and purchasing information organized.", "Suppliers", "suppliers", ["supplier", "purchase"], 3, false),
  article("record-expense", "Recording a business expense", "Capture spending with the right date, amount, and category.", "Expenses", "expenses", ["cost", "spending", "expense"], 3, false),
  article("printing-documents", "Troubleshooting invoice and receipt printing", "Check printer connectivity and document settings before trying again.", "Troubleshooting", "troubleshooting", ["printer", "receipt", "invoice"], 5, false),
  article("notifications-help", "Managing ProfitFlow notifications", "Review notification preferences and device permissions.", "Business Setup", "business-setup", ["alerts", "notifications"], 3, false),
];

export const popularSupportArticles = supportArticles.filter((item) => item.popular);
export const articlesForCategory = (slug: string) => supportArticles.filter((item) => item.categorySlug === slug);
