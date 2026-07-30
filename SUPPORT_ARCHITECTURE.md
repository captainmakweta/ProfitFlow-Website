# ProfitFlow Support Architecture

## Routes

| Route | Purpose |
| --- | --- |
| `/support` | Search-first help center home with categories and popular articles |
| `/support/getting-started` | Five-step onboarding guide and progress path |
| `/support/account` | Login, password, profile, business settings, and security help |
| `/support/inventory` | Product, stock, category, unit, barcode, and adjustment help |
| `/support/sales` | POS, invoice, receipt, return, discount, and tax help |
| `/support/customers` | Customer profiles, credit sales, invoices, and payments |
| `/support/employees` | Accounts, permissions, roles, and activity logs |
| `/support/reports` | Sales, expense, inventory, and profit reporting |
| `/support/subscriptions` | Plans, billing, renewal, payments, and cancellation |
| `/support/troubleshooting` | Synchronization, connectivity, login, printing, and performance |
| `/support/faq` | Searchable and filterable FAQ accordion |
| `/support/contact` | WhatsApp, email, and validated support request form |

## Reusable components

- `SupportHome`: Search-first portal landing experience.
- `SupportSearch`: Live article filtering used on the home and inner pages.
- `SupportPageShell`: Shared hero, breadcrumbs, sidebar, search, related content, pagination, and feedback structure.
- `SupportSidebar`: Responsive category navigation with active-route state.
- `SupportBreadcrumbs`: Accessible route context.
- `Helpful`: Interactive yes/no feedback control.
- `SupportCategoryPage`: Data-driven category and onboarding layouts.
- `SupportFaqPage`: FAQ search, category filters, and animated accordion.
- `SupportContactPage`: Direct contact cards and accessible validated form.

## Content model

`src/lib/support-data.ts` is the single source of truth for category names, route slugs, descriptions, topic lists, article counts, popular articles, and FAQ content. The dynamic `/support/[section]` route statically generates the shared category pages, while FAQ and Contact use explicit routes for their specialized interactions.

## Behavior and accessibility

Interactive surfaces use semantic controls, visible focus states, screen-reader labels, validation messages, active navigation states, and reduced-motion preferences. Contact requests open the visitor's email client with a pre-filled message; no message is falsely reported as delivered without a configured server-side mail provider.
