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
        description="Keep complete control of your stock levels with real-time inventory tracking. Get automatic alerts for low stock, manage multiple warehouses, and prevent stockouts that lose you sales."
        benefits={[
          "Real-time stock tracking across all locations",
          "Automated low stock and reorder alerts",
          "Barcode scanning and SKU management",
          "Multiple warehouse and multi-branch support",
          "Batch and expiry date tracking",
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
          "Multiple payment gateway integrations & NFC",
          "Receipt printing and digital SMS/Email receipts",
          "Split payments and gift card management",
          "Mobile POS support for on-the-go sales",
        ]}
        imagePosition="left"
        accentColor="from-[#7C3AED]"
        mockupNode={<SalesMockup />}
      />

      {/* Feature 3: Expenses */}
      <FeatureSection
        title="Expense Tracking"
        description="Monitor every rupee spent on your business. Categorize expenses, track suppliers, and get detailed insights into your spending patterns to optimize costs and improve profitability."
        benefits={[
          "Automatic expense categorization",
          "Digital receipt scanning and cloud storage",
          "Supplier payment tracking and schedules",
          "Expense budgeting and real-time alerts",
          "Cost analysis and tax deduction reports",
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
          "Customer segmentation and RFM analysis",
          "Purchase behavior and churn prediction",
          "Email and SMS marketing automation",
        ]}
        imagePosition="left"
        accentColor="from-[#10b981]"
        mockupNode={<CustomerMockup />}
      />

      {/* Feature 5: Employees */}
      <FeatureSection
        title="Employee Management"
        description="Manage your team efficiently with comprehensive employee management tools. Track shifts, manage attendance, calculate payroll, and maintain employee records all in one place."
        benefits={[
          "Shift scheduling and automated roster manager",
          "Attendance tracking with geolocation validation",
          "Automated payroll calculation and digital payslips",
          "Leave management and holiday requests",
          "Staff sales performance tracking and commission calculations",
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
          "Customer acquisition and lifetime value metrics",
          "One-click CSV & PDF export for tax compliance",
        ]}
        imagePosition="left"
        accentColor="from-[#06b6d4]"
        mockupNode={<ReportsMockup />}
      />

      {/* Feature 7: Business Insights & Telemetry */}
      <FeatureSection
        title="Business Insights & Telemetry"
        description="Monitor business performance across all branches with automated sales summaries, profit margin tracking, inventory velocity alerts, and financial overviews."
        benefits={[
          "Real-time gross margin & net profit calculations",
          "Fast-moving SKU velocity and reorder metrics",
          "Peak store traffic & sales hour identification",
          "Expense anomaly detection & cost management",
          "Multi-branch growth telemetry & store comparison",
        ]}
        imagePosition="right"
        accentColor="from-[#5B5BD6]"
        mockupNode={<BusinessInsightsMockup />}
      />

      {/* Feature 8: Payments */}
      <FeatureSection
        title="Payments & Checkout Engine"
        description="Accept payments seamlessly with built-in support for cards, mobile money, digital wallets, cash, and split payments. Get instant payouts directly into your business bank account."
        benefits={[
          "Support for Credit/Debit cards, M-Pesa, & Mobile Money",
          "Split-tender payments across multiple payment modes",
          "Instant settlement & low transaction fees",
          "Automated payment reconciliation with accounting",
          "Secure payment workflows with access controls",
        ]}
        imagePosition="left"
        accentColor="from-[#8b5cf6]"
        mockupNode={<PaymentsMockup />}
      />

      {/* Feature 9: Cloud Sync & Offline Support */}
      <FeatureSection
        title="Cloud Sync & Offline Support"
        description="Never lose a sale during internet outages. ProfitFlow operates seamlessly offline, caching transactions locally and automatically syncing to the secure cloud when back online."
        benefits={[
          "Full offline functionality for sales & register operations",
          "Automatic background sync when connection resumes",
          "Continuous encrypted cloud backup & disaster recovery",
          "Multi-device synchronization across branches",
          "Enterprise data encryption in transit and at rest",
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

