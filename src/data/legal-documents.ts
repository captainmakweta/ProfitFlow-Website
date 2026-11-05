import { CONTACT_EMAILS } from "@/constants/site";

export type LegalSectionData = {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  note?: string;
  faqs?: Array<{ question: string; answer: string }>;
};

export type LegalDocumentData = {
  slug: "privacy" | "terms" | "data-deletion" | "cookies" | "security" | "acceptable-use";
  title: string;
  eyebrow: string;
  description: string;
  lastUpdated: string;
  sections: LegalSectionData[];
};
const supportEmail = CONTACT_EMAILS.support;

const privacyEmail = CONTACT_EMAILS.privacy;
const securityEmail = CONTACT_EMAILS.security;

export const legalDocuments: Record<LegalDocumentData["slug"], LegalDocumentData> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    eyebrow: "Privacy & data",
    description: "How ProfitFlow collects, uses, stores, and protects personal and business information.",
    lastUpdated: "November 5, 2026",
    sections: [
      { id: "overview", title: "Overview", paragraphs: ["This Privacy Policy explains how ProfitFlow handles information when you visit our website, create an account, or use our cloud-based business management services. It also describes the choices and rights available to you.", "The exact information we process depends on the features you use and the information you choose to provide."] },
      { id: "information-collected", title: "Information we collect", paragraphs: ["We collect information you provide directly, information created through use of the service, and limited technical information needed to operate and improve ProfitFlow."], bullets: ["Account information, such as your name, email address, telephone number, login credentials, and account preferences.", "Business information entered by authorized users, such as business name, products, inventory records, customers, suppliers, employees, sales, and expense records.", "Usage information, including features used, interactions, error events, and approximate session activity.", "Device and connection information, such as browser type, operating system, IP address, language, and device identifiers made available by your browser.", "Communications you send to support, including their content and related contact details.", "Photos and images you choose to upload, such as product images or scans of supplier invoices. The app asks for camera or photo access only when you use these features.", "A push-notification token for your device, if you allow notifications, so the app can send you alerts.", "Subscription and payment status records, such as the plan you selected and payment confirmations. Payment credentials are entered with the payment gateway, not stored by this website."] },
      { id: "website-forms", title: "Website contact forms", paragraphs: ["The contact and support forms on this website do not send your message to our servers. They open your own email app with a pre-filled message addressed to the relevant ProfitFlow mailbox, and nothing is sent until you press send in that app."] },
      { id: "location-device", title: "Location and device security", paragraphs: ["ProfitFlow does not collect precise device location. Business and branch addresses are details you type in yourself.", "If you turn on app lock with fingerprint or face unlock, the check is performed by your device’s operating system. ProfitFlow does not receive your biometric data."] },
      { id: "analytics-cookies", title: "Analytics and cookies", paragraphs: ["This marketing website does not currently load advertising or analytics trackers. It may use essential browser storage required for language preference and core functionality, and the ProfitFlow web app uses browser storage to keep you signed in. If optional analytics are introduced, we will describe them in our Cookie Policy and provide controls where required.", "We do not describe optional tracking as active unless it is actually implemented."] },
      { id: "how-used", title: "How information is used", bullets: ["Provide, maintain, secure, and troubleshoot the service.", "Create and administer accounts and subscriptions.", "Send push notifications you have allowed, such as business alerts.", "Process user requests and provide customer support.", "Send essential service, security, and account communications.", "Understand performance and improve usability and features.", "Prevent fraud, abuse, unauthorized access, and other harmful activity.", "Meet legal obligations and enforce our agreements."] },
      { id: "storage-security", title: "Data storage and security", paragraphs: ["ProfitFlow is a cloud-based service. Information may be stored and processed by infrastructure and service providers used to operate the platform. We use reasonable administrative and technical safeguards appropriate to the current implementation, but no online service can guarantee absolute security.", "Access to production information should be limited to authorized personnel and service providers who need it for legitimate operational purposes."] },
      { id: "retention", title: "Data retention", paragraphs: ["We retain information for as long as reasonably necessary to provide the service, maintain required business records, resolve disputes, enforce agreements, and meet legal obligations. Retention periods depend on the information type, why it was collected, and applicable requirements.", "When information is no longer required, we aim to delete or anonymize it, subject to backup cycles and lawful retention needs."] },
      { id: "rights", title: "Your rights and choices", paragraphs: ["Depending on your location and applicable law, you may have rights to request access, correction, deletion, restriction, or a copy of certain personal information, and to object to some processing. We may need to verify your identity before completing a request."], bullets: ["Update available profile and business information through your account.", "Request account or personal-data deletion using our Data Deletion process.", "Manage browser cookies and permissions through your browser settings.", "Contact us to ask a privacy question or exercise an applicable right."] },
      { id: "third-parties", title: "Third-party services", paragraphs: ["ProfitFlow is built on Google Firebase. The app uses Firebase Authentication for sign-in, Cloud Firestore and Cloud Storage to store business records and uploaded images, Cloud Functions for server-side operations, Cloud Messaging for push notifications, App Check to help block abuse, and Crashlytics to receive crash reports. Google processes this information on our behalf under its own terms.", "Subscriptions are bought on the ProfitFlow website and paid through Snippe, a payment service provider that may offer mobile-money and card options. When you pay, we send Snippe your name, email address, phone number, the plan and the amount, and Snippe tells us whether the payment succeeded and gives us a transaction reference. You enter payment details with Snippe, so we never receive your mobile-money PIN or card number. The Android app does not start payments; it only reads and shows your plan, its status and its end date.", "The app can read text from a photo of a supplier invoice using Google ML Kit text recognition. The recognition runs on your device; Google may receive limited usage and diagnostic information from ML Kit under its own terms.", "Links to third-party websites are governed by those parties’ policies, not this Policy."] },
      { id: "transfers", title: "International transfers", paragraphs: ["Because ProfitFlow is cloud-based and may use providers operating in multiple countries, information may be processed outside the country where it was collected. Where applicable, we will use lawful transfer mechanisms and reasonable safeguards for such transfers."] },
      { id: "contact", title: "Contact us", paragraphs: [`For privacy questions or requests, email ${privacyEmail}. Please do not include passwords, payment credentials, or other highly sensitive information in your message.`] },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms & Conditions",
    eyebrow: "Service agreement",
    description: "The terms that govern access to and use of ProfitFlow services.",
    lastUpdated: "November 5, 2026",
    sections: [
      { id: "acceptance", title: "Acceptance of terms", paragraphs: ["By creating an account, accessing, or using ProfitFlow, you agree to these Terms and our Privacy Policy. If you use ProfitFlow for an organization, you confirm that you have authority to accept these Terms on its behalf. If you do not agree, do not use the service."] },
      { id: "accounts", title: "Account responsibilities", bullets: ["Provide accurate registration and billing information.", "Keep credentials confidential and use reasonable account security practices.", "Ensure authorized users follow these Terms.", "Notify us promptly of suspected unauthorized access.", "Remain responsible for activity performed through your account, except where prohibited by law."] },
      { id: "subscriptions", title: "Subscriptions and 14-day free trial", paragraphs: ["Eligible new customers may receive a 14-day free trial. Trial eligibility, available features, and conversion requirements may be shown during registration or checkout. Unless clearly stated during signup, a trial does not guarantee continued access after it ends.", "Paid features require a current subscription. Plan features, limits, and prices are those displayed when you subscribe and may change prospectively with reasonable notice.", "Subscriptions are bought on the ProfitFlow website. The Android app shows your current plan and when it ends, but it does not sell subscriptions. A valid subscription you already hold keeps working in every version of the app until it ends."] },
      { id: "billing", title: "Billing", paragraphs: ["Each plan is a prepaid period. A confirmed payment through our payment provider, Snippe, activates your plan for the period you bought. We do not charge you automatically: when a period ends, you renew by paying again on the website. Taxes, transaction fees, or currency conversion charges may apply.", "If you believe a payment was not activated or was recorded wrongly, contact our billing team with your transaction reference. Any refund rights will be governed by the terms presented at purchase and applicable law."] },
      { id: "cancellation", title: "Ending a subscription", paragraphs: ["Because plans do not renew automatically, there is nothing to cancel: a plan simply ends on its end date unless you pay again. When it ends, access to paid features may be restricted until you renew. Ending a plan does not delete your account or data; to delete them, see the Account Deletion page."] },
      { id: "intellectual-property", title: "Intellectual property", paragraphs: ["ProfitFlow and its software, branding, interfaces, documentation, and related materials are owned by ProfitFlow or its licensors and are protected by applicable intellectual-property laws. These Terms grant you a limited, non-exclusive, non-transferable right to use the service for its intended business purpose.", "You retain ownership of content you submit. You grant us the rights reasonably necessary to host, process, transmit, and display that content to provide the service."] },
      { id: "responsibilities", title: "User responsibilities", paragraphs: ["You must use ProfitFlow lawfully, follow our Acceptable Use Policy, maintain appropriate backups or exports where available, and ensure you have the rights and notices needed for information you enter about customers, employees, suppliers, or others."] },
      { id: "availability", title: "Service availability", paragraphs: ["We work to provide a reliable service, but availability is not guaranteed. Maintenance, internet conditions, third-party failures, security events, or circumstances outside our control may interrupt access. Features may evolve as the product improves."] },
      { id: "liability", title: "Limitation of liability", paragraphs: ["To the maximum extent permitted by applicable law, ProfitFlow will not be liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, goodwill, or data arising from use of the service. Any aggregate liability will be subject to limitations permitted by applicable law and any final commercial agreement.", "Nothing in these Terms excludes liability that cannot legally be excluded."] },
      { id: "termination", title: "Suspension and termination", paragraphs: ["We may suspend or terminate access when reasonably necessary to address non-payment, material breach, unlawful activity, security risk, abuse, or harm to the service or others. Where practical and lawful, we will provide notice and an opportunity to resolve the issue."] },
      { id: "changes", title: "Changes to these terms", paragraphs: ["We may update these Terms to reflect product, legal, or operational changes. We will update the date above and provide additional notice when appropriate. Continued use after an update takes effect constitutes acceptance where permitted by law."] },
      { id: "governing-law", title: "Governing law", note: "LEGAL REVIEW REQUIRED: The governing law, courts, dispute process, and contracting ProfitFlow entity must be confirmed by qualified counsel before commercial launch.", paragraphs: ["Until finalized in an executed agreement, this section does not designate a governing jurisdiction. Mandatory consumer or data-protection rights applicable to you remain unaffected."] },
      { id: "contact", title: "Contact", paragraphs: [`Questions about these Terms may be sent to ${supportEmail}.`] },
    ],
  },
  "data-deletion": {
    slug: "data-deletion",
    title: "Delete Your ProfitFlow Account and Data",
    eyebrow: "Account controls",
    description: "How to request deletion of your ProfitFlow account and associated personal data.",
    lastUpdated: "November 5, 2026",
    sections: [
      { id: "before-request", title: "Before you request deletion", paragraphs: ["Account deletion is intended to be permanent. Before submitting a request, export any records you are required to retain and resolve outstanding subscription or account-administration matters. Deleting the app from a device does not delete your account."] },
      { id: "in-app", title: "Delete from inside the app", paragraphs: ["A business owner can delete the business account in the app under Settings, using the Delete business account option. You are asked to type DELETE and re-enter your password to confirm. The app describes this as permanent: it deletes all sales, customers, inventory, employees and your account, and it cannot be undone."] },
      { id: "request-process", title: "Or request deletion by email", steps: ["Contact ProfitFlow Support by email or WhatsApp.", `Use the email connected to your ProfitFlow account when emailing ${privacyEmail}.`, "State the business name and clearly request account deletion.", "Complete identity and authority verification when requested. Never send your password.", "Receive confirmation after the verified request has been processed."] },
      { id: "what-is-deleted", title: "Information covered by deletion", bullets: ["User profile", "Business profile", "Products and inventory", "Sales records", "Customer and supplier information", "Employee records", "Expense records", "Staff login accounts for your business", "Uploaded files and images", "Your sign-in account"] },
      { id: "limited-retention", title: "Limited information we may retain", paragraphs: ["When a business account is deleted, the system keeps the business's payment and subscription-history records, its payment-method records and an internal security audit log, because we need them for security, accounting and legal reasons.", "We also keep a record that your account ID and your phone number (digits only) have already had a free trial. We use it only to prevent free-trial abuse; it holds no other business or customer information and is not removed when you delete your account, because removing it would defeat its purpose.", "Other limited information may also be retained when reasonably required for legal obligations, fraud prevention, security investigations, payment reconciliation, or enforcing agreements. Residual copies may remain temporarily in protected backups until normal backup rotation completes."] },
      { id: "timeline", title: "Processing period", paragraphs: ["Deletion from inside the app runs as soon as you confirm it.", "We aim to complete verified email deletion requests within 30 days of verifying your identity and authority. The time may depend on identity verification and lawful retention requirements. Residual copies in protected backups are removed as backups rotate; fixed backup retention periods have not yet been set."] },
      { id: "faq", title: "Frequently asked questions", faqs: [{ question: "Does uninstalling the app delete my data?", answer: "No. Uninstalling removes the app from your device but does not close your ProfitFlow account." }, { question: "Can I delete only some information?", answer: "You may ask support about correcting or removing specific personal information. Some business records may need to remain for operational or legal reasons." }, { question: "Can a staff member delete a business workspace?", answer: "Deletion of shared business data requires verification that the requester has sufficient authority for that workspace." }, { question: "Can deletion be reversed?", answer: "Completed deletion may not be reversible. Export required records before confirming your request." }] },
      { id: "contact", title: "Contact Support", paragraphs: [`Start a deletion request or ask a question at ${privacyEmail}.`] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Policy",
    eyebrow: "Website preferences",
    description: "A clear explanation of browser storage and cookies used by ProfitFlow.",
    lastUpdated: "November 5, 2026",
    sections: [
      { id: "what-are-cookies", title: "What cookies are", paragraphs: ["Cookies are small text files stored by a browser. Similar browser storage technologies can remember a session, preferences, or security state. This Policy uses “cookies” as a convenient term for these technologies where appropriate."] },
      { id: "essential", title: "Essential cookies", paragraphs: ["ProfitFlow may use cookies or browser storage that are necessary to deliver requested functionality, maintain secure sessions, balance traffic, remember consent choices, and protect forms or accounts. Disabling essential storage may prevent parts of the service from working."] },
      { id: "functional", title: "Functional cookies", paragraphs: ["This website may store your language choice (English or Swahili) in your browser so the site opens in the language you picked. The ProfitFlow web app also uses browser storage to keep you signed in and to remember app settings. You can control these through your browser."] },
      { id: "analytics", title: "Analytics cookies", paragraphs: ["The current marketing website does not declare optional analytics cookies. If analytics are implemented, this Policy will identify the provider, purpose, duration, and available consent controls before we describe them as active."] },
      { id: "management", title: "How to manage cookies", bullets: ["Use your browser settings to view, block, or delete cookies and site data.", "Use any consent controls displayed by ProfitFlow for optional technologies.", "Remember that clearing storage may sign you out and reset preferences.", "Review your browser’s help documentation for device-specific instructions."] },
      { id: "updates", title: "Policy updates", paragraphs: ["We will update this page when the website’s use of cookies or similar technologies materially changes. The last-updated date shows the most recent revision."] },
      { id: "contact", title: "Contact", paragraphs: [`Questions about browser storage may be sent to ${privacyEmail}.`] },
    ],
  },
  security: {
    slug: "security",
    title: "Security at ProfitFlow",
    eyebrow: "Security",
    description: "The practical safeguards and security principles that guide ProfitFlow.",
    lastUpdated: "November 5, 2026",
    sections: [
      { id: "approach", title: "Our approach", paragraphs: ["Security is an ongoing engineering and operational responsibility. ProfitFlow aims to use safeguards proportionate to the service and the information it processes. This page describes our current security principles without claiming unverified certifications or guarantees."] },
      { id: "authentication", title: "Authentication", paragraphs: ["Account access is designed around authenticated user sessions. Users are responsible for protecting credentials and should use unique passwords. The app also offers an optional app lock using a PIN or your device’s biometric unlock, and role-based permissions for staff accounts."] },
      { id: "encryption", title: "Encryption in transit", paragraphs: ["Production web traffic should be transmitted over HTTPS using modern transport-layer encryption. Encryption protects information while it travels between supported clients and the service, but cannot eliminate risks on a compromised device or account."] },
      { id: "access-controls", title: "Access controls", paragraphs: ["Access should follow least-privilege principles so users and authorized personnel can reach only the systems and information required for their responsibilities. Permissions and administrative access should be reviewed as the service evolves."] },
      { id: "backups", title: "Backups and recovery", paragraphs: ["Business continuity and backup arrangements depend on the production infrastructure in use. ProfitFlow does not promise a specific backup frequency or recovery objective on this page until those controls are operationally verified. Customers should retain exports or independent records where available and appropriate."] },
      { id: "development", title: "Secure development practices", bullets: ["Review changes before production release.", "Keep supported dependencies current based on risk.", "Validate inputs and apply secure framework defaults.", "Limit exposure of secrets and sensitive configuration.", "Investigate reported vulnerabilities and security events."] },
      { id: "disclosure", title: "Responsible disclosure", paragraphs: [`If you believe you found a security vulnerability, email ${securityEmail} with a clear description, affected URL or feature, and safe reproduction steps. Do not access other users’ data, disrupt the service, or publicly disclose an unresolved issue.`, "We will review good-faith reports and respond based on severity and available information. This page does not establish a bug-bounty program or promise payment."] },
      { id: "shared-responsibility", title: "Your security responsibilities", bullets: ["Protect account credentials and devices.", "Grant workspace access only to trusted people.", "Remove access when a person no longer needs it.", "Review unusual account activity and report concerns promptly.", "Do not send passwords or payment credentials to support."] },
    ],
  },
  "acceptable-use": {
    slug: "acceptable-use",
    title: "Acceptable Use Policy",
    eyebrow: "Responsible use",
    description: "Rules that help keep ProfitFlow reliable, lawful, and safe for every customer.",
    lastUpdated: "November 5, 2026",
    sections: [
      { id: "purpose", title: "Purpose", paragraphs: ["This Acceptable Use Policy applies to everyone who accesses ProfitFlow. It protects customers, their users, the service, and third parties from misuse. It forms part of the Terms & Conditions."] },
      { id: "acceptable", title: "Acceptable use", bullets: ["Use ProfitFlow for lawful business-management activities.", "Enter information you are authorized to collect and process.", "Respect privacy, intellectual-property, and contractual rights.", "Use integrations and exports within documented limits.", "Cooperate with reasonable security and abuse investigations."] },
      { id: "prohibited", title: "Prohibited use", bullets: ["Use the service for illegal, fraudulent, deceptive, or abusive activity.", "Attempt unauthorized access to accounts, data, systems, or networks.", "Probe, scan, or test vulnerabilities without written authorization.", "Introduce malware or code intended to damage, intercept, or disrupt.", "Overload, interfere with, reverse engineer, or circumvent service controls except where law expressly permits.", "Harass others, infringe rights, or process unlawfully obtained information.", "Misrepresent identity, affiliation, or the source of communications.", "Resell or provide unauthorized access to the service."] },
      { id: "automated-use", title: "Automated and excessive use", paragraphs: ["Automated access must use approved interfaces and respect documented limits. You may not use scripts, bots, or repeated requests in a way that degrades performance, bypasses controls, or creates unreasonable load."] },
      { id: "enforcement", title: "Enforcement", paragraphs: ["We may investigate suspected violations and take proportionate action, including limiting functionality, removing harmful content, suspending access, or terminating accounts. Where appropriate and safe, we may request corrective action before suspension.", "We may preserve or disclose information when reasonably necessary to comply with law, protect rights and safety, or investigate misuse, subject to applicable legal requirements."] },
      { id: "reporting", title: "Report misuse", paragraphs: [`Report suspected abuse to ${supportEmail}. Include enough detail for us to investigate, but do not send passwords or unnecessarily sensitive information.`] },
    ],
  },
};

export const legalCards = [
  { slug: "privacy", title: "Privacy Policy", description: "How we handle personal and business information." },
  { slug: "terms", title: "Terms & Conditions", description: "The agreement governing use of ProfitFlow." },
  { slug: "cookies", title: "Cookie Policy", description: "Browser storage, essential cookies, and your choices." },
  { slug: "security", title: "Security", description: "Our practical approach to protecting information." },
  { slug: "data-deletion", title: "Data Deletion", description: "Request account and associated data deletion." },
  { slug: "acceptable-use", title: "Acceptable Use", description: "Rules for safe, professional, and lawful use." },
] as const;
