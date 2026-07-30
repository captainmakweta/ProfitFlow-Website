import type { SupportCategory } from "@/types/support";

export const supportCategories: SupportCategory[] = [
  { slug: "getting-started", title: "Getting Started", description: "Create your account and learn the essential ProfitFlow workflow.", articleCount: 6, topics: ["Create Account", "Business Profile", "Products and Stock", "Customers and Suppliers", "First Sale", "Reports"] },
  { slug: "account", title: "Account & Login", description: "Manage sign-in, passwords, profile details, and account security.", articleCount: 5, topics: ["Login", "Password Reset", "Profile", "Security"] },
  { slug: "business-setup", title: "Business Setup", description: "Configure business details, preferences, and operating information.", articleCount: 5, topics: ["Business Profile", "Preferences", "Notifications", "Targets"] },
  { slug: "inventory", title: "Inventory Management", description: "Add products, organize stock, and make accurate adjustments.", articleCount: 8, topics: ["Products", "Stock", "Categories", "Units", "Barcode", "Adjustments"] },
  { slug: "sales", title: "Sales & Invoices", description: "Record sales and understand invoices, receipts, discounts, and returns.", articleCount: 8, topics: ["Sales", "Invoices", "Receipts", "Returns", "Discounts"] },
  { slug: "customers", title: "Customers & Credit", description: "Manage customer profiles, credit sales, and payment history.", articleCount: 6, topics: ["Customers", "Credit Sales", "Installments", "Payments"] },
  { slug: "suppliers", title: "Suppliers", description: "Keep supplier details and purchasing relationships organized.", articleCount: 4, topics: ["Supplier Profiles", "Purchases", "Balances"] },
  { slug: "employees", title: "Employees & Permissions", description: "Add employees and control access with clear roles and permissions.", articleCount: 5, topics: ["Employees", "Permissions", "Roles", "Activity"] },
  { slug: "expenses", title: "Expenses", description: "Record, categorize, and review day-to-day business spending.", articleCount: 5, topics: ["Expenses", "Categories", "Records", "Reviews"] },
  { slug: "reports", title: "Reports & Analytics", description: "Read sales, stock, expense, and profit reports with confidence.", articleCount: 7, topics: ["Sales Reports", "Expense Reports", "Inventory Reports", "Profit Reports"] },
  { slug: "subscriptions", title: "Subscriptions & Billing", description: "Understand plans, payments, renewals, and subscription status.", articleCount: 5, topics: ["Plans", "Billing", "Renewal", "Payments", "Cancellation"] },
  { slug: "troubleshooting", title: "Troubleshooting", description: "Diagnose common sign-in, sync, printing, and performance issues.", articleCount: 8, topics: ["Sync", "Internet", "Login", "Printing", "Performance"] },
];

export const getSupportCategory = (slug: string) => supportCategories.find((category) => category.slug === slug);
