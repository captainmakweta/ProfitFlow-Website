import { helpGuides } from "@/data/help-content";
import { supportCategories } from "@/data/support-categories";
import type { SupportArticle } from "@/types/support";

const popularIds = new Set(["guide_getting_started", "guide_add_product", "guide_credit_sale", "guide_record_expense", "guide_subscription"]);

export const supportArticles: SupportArticle[] = helpGuides.map((guide) => {
  const category = supportCategories.find((item) => item.slug === guide.category);
  return {
    id: guide.id,
    slug: guide.id,
    title: guide.title,
    description: guide.what,
    category: category?.title ?? "",
    categorySlug: guide.category,
    keywords: guide.title.toLowerCase().split(/\s+/),
    readingTime: Math.max(2, Math.ceil(guide.steps.length / 2)),
    featured: popularIds.has(guide.id),
    popular: popularIds.has(guide.id),
    sections: [
      { heading: "Who this is for", body: guide.who },
      { heading: "Before you start", body: guide.before },
      { heading: "Steps", steps: guide.steps },
      { heading: "What happens next", body: guide.next },
      { heading: "Common mistakes", body: guide.mistakes },
      { heading: "Quick tip", body: guide.tip },
    ],
    relatedArticleSlugs: [],
  };
});

export const popularSupportArticles = supportArticles.filter((item) => item.popular);
export const articlesForCategory = (slug: string) => supportArticles.filter((item) => item.categorySlug === slug);
