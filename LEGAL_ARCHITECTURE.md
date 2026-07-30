# ProfitFlow Legal & Compliance Center

## Purpose

The Legal & Compliance Center provides readable, searchable, printable policy pages for ProfitFlow customers, app-store reviewers, and business stakeholders. It describes the current product carefully and does not assert unverified certifications, controls, jurisdictions, or processing timelines.

## Routes

| Route | Purpose |
| --- | --- |
| `/legal` | Central Legal & Trust Center |
| `/privacy` | Privacy Policy |
| `/terms` | Terms & Conditions |
| `/data-deletion` | Account and personal-data deletion process |
| `/cookies` | Cookie and browser-storage policy |
| `/security` | Current security principles and responsible disclosure |
| `/acceptable-use` | Acceptable and prohibited use |
| `/privacy-policy` | Backward-compatible redirect to `/privacy` |

All canonical URLs use `https://profitflow.co.tz`.

## Components

The shared implementation is in `src/components/legal/legal-document.tsx`.

- `LegalLayout` renders the hero, metadata summary, responsive content grid, structured data, search state, and return link.
- `LegalSection` renders paragraphs, lists, numbered steps, notices, and FAQs.
- `LegalTableOfContents` provides sticky in-page navigation on larger screens.
- `LegalSearch` searches all headings and body content and reports result counts accessibly.
- `ReadingTime` displays an estimate based on approximately 220 words per minute.
- `PrintButton` invokes `window.print()` so users can print or use the browser’s Save as PDF option.
- `LegalBreadcrumbs` provides hierarchical navigation.

Print-specific rules are in `src/app/globals.css`. They remove navigation and decorative chrome, flatten cards, preserve readable contrast, and avoid server-generated PDFs.

## Content structure

Policy content and hub card definitions live in `src/data/legal-documents.ts`. Each document contains:

- route slug;
- title, eyebrow, description, and last-updated date;
- ordered sections with stable anchor IDs;
- paragraphs, bullets, numbered steps, notices, or FAQ entries.

SEO helpers live in `src/lib/legal-metadata.ts`. Each policy page exports static Next.js metadata with a title, description, canonical URL, Open Graph values, and Twitter card. `LegalLayout` also emits `WebPage` JSON-LD. The hub emits `CollectionPage` JSON-LD.

## Updating a policy

1. Edit the relevant entry in `src/data/legal-documents.ts`.
2. Preserve stable section IDs where possible because they are link targets.
3. Update `lastUpdated` when wording materially changes.
4. If a title or description changes, the route automatically receives the updated metadata.
5. Run `npm run lint` and `npm run build`.
6. Review the page at desktop, tablet, mobile, and print preview sizes.
7. Confirm links, search matches, heading order, focus visibility, and the rendered JSON-LD.

## Business and legal review still required

This implementation is product copy, not a substitute for legal advice. Before commercial or app-store submission, qualified counsel and the responsible ProfitFlow business owner should confirm:

- the legal name, address, and jurisdiction of the contracting entity;
- governing law, courts, and dispute-resolution language;
- verified data-deletion acknowledgement and completion timelines;
- subscription renewal, tax, payment, cancellation, and refund requirements;
- actual production vendors, subprocessors, hosting regions, and international-transfer mechanisms;
- applicable privacy rights and regulator disclosures by market;
- production cookie and analytics inventory;
- verified authentication, encryption, access-control, backup, logging, incident-response, and recovery controls;
- retention periods for each data category;
- app-store-specific account-deletion and privacy disclosures.

Claims about certifications, “bank-grade” controls, guaranteed uptime, backup frequency, recovery targets, or regulatory compliance must not be added unless they are current, documented, and independently verifiable.
