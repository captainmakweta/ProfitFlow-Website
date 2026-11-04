// Compatibility exports for the support route components.
// All content is derived from src/data/help-content.ts (the app's own Help Center).
import { helpFaqs } from "@/data/help-content";
import { supportCategories } from "@/data/support-categories";

export { supportCategories as supportSections, getSupportCategory as getSupportSection } from "@/data/support-categories";
export { supportArticles, popularSupportArticles as popularArticles } from "@/data/support-articles";
export type { SupportCategory as SupportSection } from "@/types/support";

export const faqItems = helpFaqs.map((faq) => ({
  id: faq.id,
  categorySlug: faq.category,
  category: supportCategories.find((category) => category.slug === faq.category)?.title ?? "",
  question: faq.question,
  answer: faq.answer,
}));
