import { articles } from "@/data/articles";
import { ArticleCard } from "@/components/details/article-card";
import { ActionLink } from "@/components/ui/action";
import styles from "./news-preview.module.css";

export function BlogPreview() {
  if (!articles.length) return null;
  return (
    <section className={styles.section} aria-labelledby="news-preview-heading">
      <div className="xag-section-inner">
        <div className={styles.header}>
          <div>
            <span className={styles.eyebrow}>News Room</span>
            <h2 id="news-preview-heading">Market insights &amp; resources</h2>
            <p>Insight from the people who work this market every day.</p>
          </div>
          <ActionLink href="/blog">All articles</ActionLink>
        </div>
        <div className={styles.grid}>
          {articles.slice(0, 3).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}
