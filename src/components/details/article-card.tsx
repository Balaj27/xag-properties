import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";
import { articleReadingTime } from "@/data/articles";
import { ActionVisual } from "@/components/ui/action";
import styles from "./details.module.css";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className={styles.articleCard}>
      <Link className={styles.cardLink} href={`/blog/${article.slug}`}>
        <div className={styles.cardImage}>
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={1600}
            height={1200}
            sizes="(max-width:767px) 100vw, 48vw"
          />
        </div>
        <div className={styles.cardMeta}>
          <span>{article.category}</span>
          <span>{articleReadingTime(article)}</span>
        </div>
        <h3>{article.title}</h3>
        <ActionVisual>Read more</ActionVisual>
      </Link>
    </article>
  );
}
