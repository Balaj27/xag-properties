import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/details/article-card";
import { BlogFilters, FilterableBlogCard } from "@/components/ui/blog-filter";
import styles from "./news-content.module.css";

export function Content() {
  const categories = [...new Set(articles.map((article) => article.category))];
  return (
    <section
      className={styles.section}
      aria-labelledby="news-collection-heading"
    >
      <div className="xag-section-inner">
        <div className={styles.header}>
          <h2 id="news-collection-heading">Explore the news room</h2>
          <BlogFilters categories={categories} />
        </div>
        <div className={styles.grid}>
          {articles.map((article) => (
            <FilterableBlogCard category={article.category} key={article.slug}>
              <ArticleCard article={article} />
            </FilterableBlogCard>
          ))}
        </div>
        {!articles.length && (
          <p className={styles.empty}>
            News and insights are on their way. Check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
