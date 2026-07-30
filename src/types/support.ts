export type SupportCategory = {
  slug: string;
  title: string;
  description: string;
  articleCount: number;
  topics: string[];
};

export type SupportArticleSection = {
  heading: string;
  body: string;
};

export type SupportArticle = {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  categorySlug: string;
  keywords: string[];
  readingTime: number;
  featured: boolean;
  popular: boolean;
  sections: SupportArticleSection[];
  relatedArticleSlugs: string[];
};
