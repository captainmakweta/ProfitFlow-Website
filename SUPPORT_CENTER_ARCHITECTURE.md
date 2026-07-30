# ProfitFlow Support Center Architecture

## Routes

- `/support` — search-first Support Center homepage.
- `/support/faq` — searchable FAQ content with valid FAQ structured data.
- `/support/getting-started` — six-step setup journey and related guides.
- `/support/troubleshooting` — synchronization, printing, sign-in, and performance help.
- `/support/account` — login, password, profile, and security help.
- `/support/inventory` — products, stock, barcodes, categories, and adjustments.
- `/support/sales` — sales, invoices, receipts, discounts, and returns.
- `/support/customers` — customers, credit sales, installments, and payment history.
- `/support/employees` — employee accounts, roles, and permissions.
- `/support/reports` — sales, expense, inventory, and profit reports.
- `/support/subscriptions` — plans, billing, payments, renewals, and cancellation.
- `/support/business-setup`, `/support/suppliers`, and `/support/expenses` — additional category routes used by the main Support Center.
- `/support/contact` — existing dedicated support contact route.

## Data structure

- `src/types/support.ts` defines `SupportCategory`, `SupportArticle`, and article section types.
- `src/data/support-categories.ts` is the category source of truth.
- `src/data/support-articles.ts` stores searchable article metadata and article relationships.
- `src/lib/support-data.ts` retains compatibility exports for existing support components and stores FAQ entries.

Each article supports an ID, slug, title, description, category, category slug, keywords, reading time, featured/popular flags, content sections, and related article slugs.

## Reusable components

- `SupportSearch` — client-side search, highlighting, clear action, Ctrl/Cmd+K shortcut, arrow-key navigation, and live results.
- `SupportCategoryCard` — category summary, article count, and route.
- `SupportArticleCard` — article title, category, reading time, and route.
- `GettingStartedSteps` — connected desktop setup journey and mobile card stack.
- `TroubleshootingAccordion` — accessible expandable problem summaries.
- `SupportStatusCard` — static neutral status presentation.
- `SupportContactCTA` — official WhatsApp, email, and Contact page actions.
- `SupportBreadcrumbs` — visible route hierarchy for inner pages.
- `SupportPageShell` — shared inner-page heading, navigation, related content, pagination, and feedback.

## Search behavior

Search matches article titles, descriptions, categories, and keywords in memory. Results update immediately, support mouse and keyboard navigation, and route to the relevant support category. Escape clears results. Ctrl+K or Cmd+K focuses the search field. There is no remote search index yet.

## Adding an article

1. Add a `SupportArticle` entry in `src/data/support-articles.ts`.
2. Use an existing `categorySlug` from `src/data/support-categories.ts`.
3. Provide useful keywords, a realistic reading time, content sections, and related slugs.
4. Mark `popular` or `featured` only when the article should appear in curated lists.

## Adding a category

1. Add a category entry to `src/data/support-categories.ts`.
2. Add a matching icon to the category icon list in `support-home.tsx`.
3. Add at least one article with the same category slug.
4. The statically generated `/support/[section]` route will create the category page.

## Static content and future integrations

Article metadata, FAQ entries, business hours, and service statuses are currently static. Future integrations can add:

- a content management system for full article bodies;
- a hosted search index for typo tolerance and analytics;
- monitoring-provider data for live service status and incidents;
- support-ticket submission through a secure server-side provider;
- feedback analytics for article helpfulness.

The service-status component contains an inline code comment marking the monitoring integration requirement. It does not publish fabricated uptime percentages.
