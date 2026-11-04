import type { Metadata } from "next";
import { FeaturesHeroSection } from "@/components/sections/features-hero-section";
import { FeatureCategoriesGrid } from "@/components/sections/feature-categories-grid";
import { FeatureSection } from "@/components/sections/feature-section";
import { BusinessInsightsSection } from "@/components/sections/business-insights-section";
import { BusinessTypesSection } from "@/components/sections/business-types-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FeaturesCTASection } from "@/components/sections/features-cta-section";
import {
  InventoryMockup,
  SalesMockup,
  ExpenseMockup,
  CustomerMockup,
  EmployeeMockup,
  ReportsMockup,
  BusinessInsightsMockup,
  PaymentsMockup,
  CloudSyncMockup,
} from "@/components/sections/feature-mockups";

export const metadata: Metadata = {
  title: "ProfitFlow Features | Complete Business Management",
  description: "Explore ProfitFlow tools for inventory, sales, expenses, customers, employees, reporting, payments, and cloud operations.",
  alternates: { canonical: "/features" },
  openGraph: {
    title: "ProfitFlow Features | Complete Business Management",
    description: "Explore ProfitFlow tools for inventory, sales, expenses, customers, employees, reporting, payments, and cloud operations.",
    url: "/features",
    siteName: "ProfitFlow",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "ProfitFlow Features | Complete Business Management",
    description: "Explore ProfitFlow tools for modern business operations.",
  },
};

export default function FeaturesPage() {
  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <FeaturesHeroSection />

      {/* 2. Feature Categories Grid (15 cards) */}
      <FeatureCategoriesGrid />

      {/* 3. Individual Feature Sections (9 sections) */}
      {/* Feature 1: Inventory */}
      <FeatureSection
        title="Inventory Management"
        description="Keep complete control of your stock levels with real-time inventory tracking. Get low-stock alerts and keep stock organized across your branches to help prevent stockouts."
        benefits={[
          "Live stock levels across your business",
          "Low-stock alerts",
          "Product catalog with categories and bulk stock import",
          "Multi-branch support",
          "Stock movement history",
        ]}
        imagePosition="right"
        accentColor="from-[#5B5BD6]"
        mockupNode={<InventoryMockup />}
      />

      {/* Feature 2: Sales & POS */}
      <FeatureSection
        title="Sales & Point of Sale"
        description="Process transactions faster than ever with our modern POS system. Accept multiple payment methods, manage customer transactions, and sync sales data instantly across your business."
        benefits={[
          "Fast and intuitive checkout experience",
          "Cash and recorded payment tracking",
          "Receipt printing and digital receipt records",
          "Clear sale summaries for daily reconciliation",
          "Mobile-friendly POS support for daily sales",
        ]}
        imagePosition="left"
        accentColor="from-[#7C3AED]"
        mockupNode={<SalesMockup />}
      />

      {/* Feature 3: Expenses */}
      <FeatureSection
        title="Expense Tracking"
        description="Monitor business spending in one place. Categorize expenses, track supplier costs, and review spending patterns to improve cost control."
        benefits={[
          "Expense categories",
          "Expense records with supporting details",
          "Supplier purchases and balances",
          "Expense reports",
        ]}
        imagePosition="right"
        accentColor="from-[#f59e0b]"
        mockupNode={<ExpenseMockup />}
      />

      {/* Feature 4: Customers */}
      <FeatureSection
        title="Customer Management"
        description="Build stronger customer relationships with comprehensive customer profiles. Track purchase history, preferences, and create targeted marketing campaigns to increase loyalty and repeat sales."
        benefits={[
          "Detailed customer profiles and purchase history",
          "Custom loyalty program and points tracking",
          "Customer grouping for easier follow-up",
          "Repeat purchase and customer activity insights",
          "Customer contact details kept with sales context",
        ]}
        imagePosition="left"
        accentColor="from-[#10b981]"
        mockupNode={<CustomerMockup />}
      />

      {/* Feature 5: Employees */}
      <FeatureSection
        title="Employee Management"
        description="Manage your team efficiently with comprehensive employee management tools. Add staff accounts, control what each person can access, and track staff sales performance and commissions."
        benefits={[
          "Employee accounts and records",
          "Role-based access and permissions",
          "Staff sales performance reports",
          "Commission settings",
        ]}
        imagePosition="right"
        accentColor="from-[#ef4444]"
        mockupNode={<EmployeeMockup />}
      />

      {/* Feature 6: Reports */}
      <FeatureSection
        title="Business Reports & Analytics"
        description="Get comprehensive insights into your business with powerful reporting tools. Generate financial reports, sales summaries, inventory analysis, and more with just a few clicks."
        benefits={[
          "Automated profit and loss (P&L) statements",
          "Sales summaries and revenue trend analysis",
          "Inventory valuation and deadstock reports",
          "Customer and product activity summaries",
          "CSV and PDF exports for business review",
        ]}
        imagePosition="left"
        accentColor="from-[#06b6d4]"
        mockupNode={<ReportsMockup />}
      />

      {/* Feature 7: Business Insights & Reports */}
      <FeatureSection
        title="Business Insights & Reports"
        description="Monitor business performance across all branches with sales summaries, profit and loss reporting, stock reports, and business health insights."
        benefits={[
          "Profit and loss reporting",
          "Sales, stock, purchases and expenses reports",
          "Customer and employee reports",
          "Business health insights",
        ]}
        imagePosition="right"
        accentColor="from-[#5B5BD6]"
        mockupNode={<BusinessInsightsMockup />}
      />

      {/* Feature 8: Payments */}
      <FeatureSection
        title="Payments & Checkout Engine"
        description="Record checkout payments clearly, keep sale totals organized, and review payment activity alongside inventory and customer records."
        benefits={[
          "Cash and recorded payment method tracking",
          "Clear checkout summaries for each sale",
          "Payment status visibility for daily review",
          "Sales records connected with inventory updates",
          "Role-aware access to checkout workflows",
        ]}
        imagePosition="left"
        accentColor="from-[#8b5cf6]"
        mockupNode={<PaymentsMockup />}
      />

      {/* Feature 9: Cloud Sync & Multi-Device Access */}
      <FeatureSection
        title="Cloud Sync & Multi-Device Access"
        description="Your business records are stored in the cloud and available on your devices when you sign in."
        benefits={[
          "Data stored in the cloud",
          "Cloud synchronization for supported business records",
          "Multi-device synchronization across branches",
          "Secure authentication and access controls",
        ]}
        imagePosition="right"
        accentColor="from-[#0284c7]"
        mockupNode={<CloudSyncMockup />}
      />

      {/* 4. Business Insights Dedicated Deep-Dive Section */}
      <BusinessInsightsSection />

      {/* 5. Business Types Grid (11 industries) */}
      <BusinessTypesSection />

      {/* 6. Why ProfitFlow Comparison Table */}
      <ComparisonSection />

      {/* 7. FAQ Accordion */}
      <FAQSection />

      {/* 8. Conversion CTA Section */}
      <FeaturesCTASection />
    </div>
  );
}

