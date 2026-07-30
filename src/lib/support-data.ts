// Compatibility exports for the existing support route components.
export { supportCategories as supportSections, getSupportCategory as getSupportSection } from "@/data/support-categories";
export { supportArticles, popularSupportArticles as popularArticles } from "@/data/support-articles";
export type { SupportCategory as SupportSection } from "@/types/support";

export const faqItems = [
  { category: "Getting Started", question: "How do I create my ProfitFlow account?", answer: "Choose Create Account and continue to the official ProfitFlow application. Use contact details you can access for future account recovery." },
  { category: "Getting Started", question: "What should I configure first?", answer: "Start with your business profile and preferences, then add product categories and opening stock before recording sales." },
  { category: "Account and Login", question: "Where do I sign in?", answer: "Use the Login link on this website, then choose Open ProfitFlow Web App to continue to the official application." },
  { category: "Account and Login", question: "I forgot my password. What should I do?", answer: "Open the official application, choose Forgot Password, and follow the instructions sent to your registered email address." },
  { category: "Sales", question: "How do I record a completed sale?", answer: "Add the products and quantities, confirm the payment details, then complete the sale so ProfitFlow can update the related records." },
  { category: "Sales", question: "What is the difference between an invoice and a receipt?", answer: "An invoice is a document showing money that remains partially or fully unpaid. A receipt is proof that payment has been completed." },
  { category: "Inventory", question: "Can I use barcodes with my products?", answer: "Yes. Add the product barcode while creating or updating its inventory record." },
  { category: "Inventory", question: "How do I correct a stock count?", answer: "Use an inventory adjustment, enter the correct quantity, and record a clear reason for the change." },
  { category: "Customers", question: "What customer information can I record?", answer: "You can maintain the customer details and transaction information available in your ProfitFlow account. Collect only information your business is authorized to use." },
  { category: "Suppliers", question: "How do supplier records help?", answer: "Supplier records help keep contact and purchasing context connected to the products and stock your business manages." },
  { category: "Employees", question: "Can employees have different responsibilities?", answer: "Use the access and employee controls available in your account to reflect each person's responsibilities, and remove access when it is no longer needed." },
  { category: "Expenses", question: "How should I record an expense?", answer: "Enter the amount, category, date, and a useful description. Attach supporting information where that feature is available." },
  { category: "Reports", question: "Why might a report differ from my notes?", answer: "Check the selected date range, filters, payment status, and whether all relevant sales, expenses, or adjustments were recorded." },
  { category: "Invoices and Receipts", question: "When should I issue an invoice?", answer: "Use an invoice when money remains partially or fully unpaid. Issue a receipt after payment has been completed." },
  { category: "Credit Sales", question: "How are credit sales tracked?", answer: "Record the sale with the unpaid balance and customer information so later payments can be applied to the outstanding amount." },
  { category: "Installment Sales", question: "How do installment payments affect the balance?", answer: "Each completed installment reduces the amount outstanding. The sale remains partially unpaid until the full agreed amount is received." },
  { category: "Subscription and Billing", question: "How long is the free trial?", answer: "Eligible new accounts can receive a 14-day free trial. The application shows the current plan and payment options." },
  { category: "Subscription and Billing", question: "How do I renew my subscription?", answer: "Open subscription settings in the ProfitFlow application, review the available plan, select a supported payment method, and confirm the renewal." },
  { category: "Cloud Synchronization", question: "What should I do when data is not synchronizing?", answer: "Confirm that your connection is stable, keep ProfitFlow open briefly, and retry. If pending changes remain, contact support with the affected device and approximate time." },
  { category: "Notifications", question: "Why am I not receiving notifications?", answer: "Check the notification settings in ProfitFlow and your device, confirm that permissions are enabled, and verify that connectivity is available." },
  { category: "Troubleshooting", question: "What should I do when data is not synchronizing?", answer: "Confirm that your connection is stable, keep ProfitFlow open briefly, and retry. If pending changes remain, contact support with the affected device and approximate time." },
  { category: "Troubleshooting", question: "What details should I send to support?", answer: "Describe what you expected, what happened, the affected device, and the approximate time. Do not send passwords or full payment credentials." },
  { category: "Data and Privacy", question: "How can I request account deletion?", answer: "Follow the verified request steps on the Data Deletion page. You can contact support by email or WhatsApp and may be asked to confirm your identity and authority." },
  { category: "Data and Privacy", question: "Does uninstalling the app delete my account?", answer: "No. Removing the app from a device does not delete your ProfitFlow account or associated cloud data." },
];
