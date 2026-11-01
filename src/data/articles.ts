import { cmsArticles, type CmsArticle } from "./content";
export type Article = CmsArticle;
export const articles: Article[] = cmsArticles;
export function articleReadingTime(article: Article) {
  const words = article.sections
    .flatMap((section) => [...section.paragraphs, ...(section.points ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
}
