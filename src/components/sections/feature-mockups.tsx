"use client";

import React, { useState } from "react";
import {
  Package,
  AlertTriangle,
  Barcode,
  ShoppingCart,
  CreditCard,
  CheckCircle2,
  TrendingUp,
  PieChart,
  Users,
  Award,
  Calendar,
  Clock,
  BarChart2,
  Download,
  RefreshCw,
  Zap,
  DollarSign,
  CloudCheck,
  Lock,
} from "lucide-react";

// Helper pulse badge
function LiveBadge({ label = "LIVE DEMO" }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--primary)]/20 bg-[color:var(--primary)]/10 px-2.5 py-0.5 text-xs font-semibold text-[color:var(--primary)]">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[color:var(--primary)] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[color:var(--primary)]"></span>
      </span>
      {label}
    </div>
  );
}

// 1. INVENTORY MOCKUP
export function InventoryMockup() {
  const [selectedCategory, setSelectedCategory] = useState("All Items");

  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--primary)]/10 text-[color:var(--primary)] font-semibold">
            <Package size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Real-Time Inventory</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">3 Locations • 1,420 SKUs</p>
          </div>
        </div>
        <LiveBadge label="Auto-Sync" />
      </div>

      {/* Category Pills */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none">
        {["All Items", "Electronics", "Groceries", "Low Stock (4)"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              selectedCategory === cat
                ? "bg-[color:var(--primary)] text-white shadow-xs"
                : "bg-[color:var(--surface-muted)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stock Cards Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3">
          <p className="text-xs text-[color:var(--muted-foreground)] font-medium">Total Stock Value</p>
          <p className="text-lg font-bold text-[color:var(--foreground)] mt-0.5">$48,290.00</p>
          <span className="inline-flex items-center text-[10px] font-semibold text-[color:var(--success)] mt-1">
            <TrendingUp size={12} className="mr-0.5" /> +12% this month
          </span>
        </div>
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
          <p className="text-xs text-amber-700 dark:text-amber-400 font-medium flex items-center gap-1">
            <AlertTriangle size={12} /> Low Stock Alert
          </p>
          <p className="text-lg font-bold text-amber-900 dark:text-amber-300 mt-0.5">4 Products</p>
          <span className="text-[10px] text-amber-700 dark:text-amber-400">Reorder triggered</span>
        </div>
      </div>

      {/* Item List Preview */}
      <div className="space-y-2">
        {[
          { name: "Wireless Earbuds Pro", sku: "SKU-9921", stock: 48, status: "In Stock", color: "text-[color:var(--success)]" },
          { name: "Smart Fitness Watch", sku: "SKU-8812", stock: 3, status: "Low Stock", color: "text-amber-600" },
          { name: "Organic Dark Coffee 1kg", sku: "SKU-1043", stock: 120, status: "In Stock", color: "text-[color:var(--success)]" },
        ].map((item) => (
          <div key={item.sku} className="flex items-center justify-between p-2.5 rounded-xl bg-[color:var(--surface-muted)] border border-[color:var(--border)]/60 text-xs">
            <div className="flex items-center gap-2.5">
              <Barcode size={16} className="text-[color:var(--muted-foreground)]" />
              <div>
                <p className="font-semibold text-[color:var(--foreground)]">{item.name}</p>
                <p className="text-[10px] text-[color:var(--muted-foreground)]">{item.sku}</p>
              </div>
            </div>
            <div className="text-right">
              <span className={`font-bold ${item.color}`}>{item.stock} left</span>
              <p className="text-[10px] text-[color:var(--muted-foreground)]">{item.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 2. SALES & POS MOCKUP
export function SalesMockup() {
  const [activePayment, setActivePayment] = useState<"card" | "cash" | "mpesa">("card");

  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--accent)]/10 text-[color:var(--accent)] font-semibold">
            <ShoppingCart size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Smart POS Terminal</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">Order #PF-84920</p>
          </div>
        </div>
        <LiveBadge label="REGISTER 01" />
      </div>

      {/* Cart Items */}
      <div className="space-y-2 mb-4">
        <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-[color:var(--surface-muted)]">
          <span className="font-medium text-[color:var(--foreground)]">1x Mechanical Keyboard</span>
          <span className="font-semibold text-[color:var(--foreground)]">$129.00</span>
        </div>
        <div className="flex justify-between items-center text-xs p-2 rounded-lg bg-[color:var(--surface-muted)]">
          <span className="font-medium text-[color:var(--foreground)]">2x Ergonomic Mouse Pad</span>
          <span className="font-semibold text-[color:var(--foreground)]">$38.00</span>
        </div>
      </div>

      {/* Payment Total */}
      <div className="rounded-xl border border-[color:var(--border)] bg-gradient-to-r from-[color:var(--primary)]/5 to-[color:var(--accent)]/5 p-3 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-xs text-[color:var(--muted-foreground)]">Total Due (Incl. Tax)</span>
          <span className="text-xl font-bold text-[color:var(--primary)]">$167.00</span>
        </div>
      </div>

      {/* Payment Selection Buttons */}
      <p className="text-[11px] font-semibold text-[color:var(--muted-foreground)] mb-2 uppercase tracking-wider">Select Payment Method</p>
      <div className="grid grid-cols-3 gap-2">
        {[
          { id: "card", label: "Card / NFC", icon: CreditCard },
          { id: "cash", label: "Cash", icon: DollarSign },
          { id: "mpesa", label: "Mobile Pay", icon: Zap },
        ].map((pay) => {
          const Icon = pay.icon;
          return (
            <button
              key={pay.id}
              onClick={() => setActivePayment(pay.id as "card" | "cash" | "mpesa")}
              className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-medium transition-all ${
                activePayment === pay.id
                  ? "border-[color:var(--primary)] bg-[color:var(--primary)]/10 text-[color:var(--primary)] shadow-xs"
                  : "border-[color:var(--border)] bg-[color:var(--surface-muted)] text-[color:var(--muted-foreground)] hover:border-[color:var(--primary)]/50"
              }`}
            >
              <Icon size={16} className="mb-1" />
              {pay.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// 3. EXPENSE MOCKUP
export function ExpenseMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 font-semibold">
            <PieChart size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Expense Breakdown</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">This Month Spending</p>
          </div>
        </div>
        <span className="text-xs font-bold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
          Budget: 68% Used
        </span>
      </div>

      {/* Progress Bars */}
      <div className="space-y-3 mb-4">
        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span className="text-[color:var(--foreground)]">Supplier Restock</span>
            <span className="text-[color:var(--muted-foreground)]">$12,450.00 (52%)</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[color:var(--surface-muted)] overflow-hidden">
            <div className="h-full bg-[color:var(--primary)] rounded-full" style={{ width: "52%" }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span className="text-[color:var(--foreground)]">Store Utilities & Rent</span>
            <span className="text-[color:var(--muted-foreground)]">$4,200.00 (28%)</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[color:var(--surface-muted)] overflow-hidden">
            <div className="h-full bg-[color:var(--accent)] rounded-full" style={{ width: "28%" }}></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium mb-1">
            <span className="text-[color:var(--foreground)]">Staff Logistics</span>
            <span className="text-[color:var(--muted-foreground)]">$1,850.00 (20%)</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[color:var(--surface-muted)] overflow-hidden">
            <div className="h-full bg-amber-500 rounded-full" style={{ width: "20%" }}></div>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3 flex items-center justify-between text-xs">
        <span className="text-[color:var(--muted-foreground)] font-medium">Auto-Categorized Receipts</span>
        <span className="font-bold text-[color:var(--success)] flex items-center gap-1">
          <CheckCircle2 size={14} /> 100% Synced
        </span>
      </div>
    </div>
  );
}

// 4. CUSTOMER MOCKUP
export function CustomerMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-semibold">
            <Users size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Customer Intelligence</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">3,820 Active Profiles</p>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
          VIP Loyalty Active
        </span>
      </div>

      {/* Customer Spotlight Card */}
      <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3.5 mb-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 rounded-full bg-[color:var(--primary)] text-white font-bold text-xs flex items-center justify-center">
              JA
            </div>
            <div>
              <p className="text-xs font-bold text-[color:var(--foreground)]">Jane Amaka</p>
              <p className="text-[10px] text-[color:var(--muted-foreground)]">Repeat Customer • 18 Purchases</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-500/10 px-2 py-0.5 rounded-md">
            <Award size={12} /> Gold Tier
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-[color:var(--border)]">
          <div>
            <span className="text-[color:var(--muted-foreground)]">Lifetime Spend:</span>
            <p className="font-bold text-[color:var(--foreground)]">$3,420.50</p>
          </div>
          <div>
            <span className="text-[color:var(--muted-foreground)]">Loyalty Points:</span>
            <p className="font-bold text-[color:var(--primary)]">1,240 pts</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. EMPLOYEE MOCKUP
export function EmployeeMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 font-semibold">
            <Calendar size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Employee Shifts & Attendance</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">8 Active Staff Today</p>
          </div>
        </div>
        <LiveBadge label="SHIFT ACTIVE" />
      </div>

      <div className="space-y-2.5">
        {[
          { name: "David K.", role: "Shift Supervisor", status: "Clocked In (08:00 AM)", time: "7h 45m worked" },
          { name: "Sarah M.", role: "Cashier Terminal 2", status: "Clocked In (09:15 AM)", time: "6h 30m worked" },
          { name: "Alex R.", role: "Inventory Manager", status: "On Break", time: "Scheduled till 6 PM" },
        ].map((emp, i) => (
          <div key={i} className="flex items-center justify-between p-2.5 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] text-xs">
            <div className="flex items-center gap-2.5">
              <Clock size={16} className="text-[color:var(--primary)]" />
              <div>
                <p className="font-semibold text-[color:var(--foreground)]">{emp.name}</p>
                <p className="text-[10px] text-[color:var(--muted-foreground)]">{emp.role}</p>
              </div>
            </div>
            <div className="text-right">
              <span className="font-medium text-[color:var(--foreground)]">{emp.status}</span>
              <p className="text-[10px] text-[color:var(--muted-foreground)]">{emp.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// 6. REPORTS MOCKUP
export function ReportsMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-600 font-semibold">
            <BarChart2 size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)] font-display">Financial & Profit Reports</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">Automated P&L Summary</p>
          </div>
        </div>
        <button className="flex items-center gap-1 text-xs font-semibold text-[color:var(--primary)] bg-[color:var(--primary)]/10 px-2.5 py-1 rounded-lg hover:bg-[color:var(--primary)]/20 transition-colors">
          <Download size={14} /> Export CSV
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="p-2.5 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)]">
          <p className="text-[10px] text-[color:var(--muted-foreground)]">Gross Sales</p>
          <p className="text-sm font-bold text-[color:var(--foreground)]">$64,800</p>
        </div>
        <div className="p-2.5 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)]">
          <p className="text-[10px] text-[color:var(--muted-foreground)] font-medium">COGS</p>
          <p className="text-sm font-bold text-rose-500">$32,100</p>
        </div>
        <div className="p-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10">
          <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold">Net Profit</p>
          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-300">$32,700</p>
        </div>
      </div>
    </div>
  );
}

// 7. BUSINESS INSIGHTS MOCKUP
export function BusinessInsightsMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--primary)]/10 text-[color:var(--primary)] font-semibold">
            <TrendingUp size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Business Growth Telemetry</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">Real-time Margin & Performance Analysis</p>
          </div>
        </div>
        <LiveBadge label="AUTOMATED INSIGHTS" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3 text-xs">
          <span className="text-[color:var(--muted-foreground)] font-medium">Net Profit Margin</span>
          <p className="text-lg font-bold text-[color:var(--foreground)] mt-0.5">38.4%</p>
          <span className="text-[10px] font-semibold text-[color:var(--success)]">+3.8% vs last week</span>
        </div>
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3 text-xs">
          <span className="text-[color:var(--muted-foreground)] font-medium">Top Velocity Category</span>
          <p className="text-lg font-bold text-[color:var(--primary)] mt-0.5">Electronics</p>
          <span className="text-[10px] font-semibold text-[color:var(--muted-foreground)]">142 units sold today</span>
        </div>
      </div>

      <div className="rounded-xl border border-[color:var(--border)] bg-gradient-to-r from-[color:var(--primary)]/5 to-[color:var(--accent)]/5 p-3 text-xs">
        <div className="flex items-center justify-between font-semibold text-[color:var(--foreground)]">
          <span>Peak Store Hours</span>
          <span className="text-[color:var(--primary)]">02:00 PM – 05:30 PM</span>
        </div>
        <p className="text-[11px] text-[color:var(--muted-foreground)] mt-1">Staff scheduling optimized for high traffic windows.</p>
      </div>
    </div>
  );
}

// 8. PAYMENTS MOCKUP
export function PaymentsMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 font-semibold">
            <CreditCard size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Unified Payment Engine</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">Cards, Mobile Money & Split Tender</p>
          </div>
        </div>
        <LiveBadge label="INSTANT PAYOUTS" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3 text-xs">
          <span className="text-[color:var(--muted-foreground)]">Today&apos;s Transactions</span>
          <p className="text-lg font-bold text-[color:var(--foreground)]">148 Cleared</p>
        </div>
        <div className="rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)] p-3 text-xs">
          <span className="text-[color:var(--muted-foreground)]">Success Rate</span>
          <p className="text-lg font-bold text-[color:var(--success)]">99.98%</p>
        </div>
      </div>
    </div>
  );
}

// 9. CLOUD SYNC MOCKUP
export function CloudSyncMockup() {
  return (
    <div className="w-full rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[var(--shadow-md)]">
      <div className="flex items-center justify-between border-b border-[color:var(--border)] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-600 font-semibold">
            <CloudCheck size={20} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[color:var(--foreground)]">Offline Support & Cloud Backup</h4>
            <p className="text-xs text-[color:var(--muted-foreground)]">Protected business records</p>
          </div>
        </div>
        <span className="text-xs font-bold text-sky-600 bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20 flex items-center gap-1">
          <Lock size={12} /> Secure Access
        </span>
      </div>

      <div className="space-y-2 text-xs">
        <div className="flex items-center justify-between p-3 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface-muted)]">
          <div className="flex items-center gap-2.5">
            <RefreshCw size={16} className="text-sky-500 animate-spin" style={{ animationDuration: "6s" }} />
            <div>
              <p className="font-semibold text-[color:var(--foreground)]">Offline Cache Engine</p>
              <p className="text-[10px] text-[color:var(--muted-foreground)]">Zero transactions lost during network drop</p>
            </div>
          </div>
          <span className="font-bold text-[color:var(--success)]">Active</span>
        </div>
      </div>
    </div>
  );
}
