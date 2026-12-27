import { ARTICLES_PART_1, type BlogArticle } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export type { ArticleSection, BlogArticle } from './articlesPart1';

export const ALL_ARTICLES: BlogArticle[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export const ARTICLE_CATEGORIES = [
  'All',
  'Fundamentals',
  'Formulas',
  'Interpretation',
  'Tools & Practice',
] as const;

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(slugs: string[]): BlogArticle[] {
  return slugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is BlogArticle => Boolean(item));
}
