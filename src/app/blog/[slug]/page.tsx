import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, articleReadingTime } from "@/data/articles";
import { team } from "@/data/team";
import { DetailShell } from "@/components/details/detail-shell";
import { ArticleCard } from "@/components/details/article-card";
import { ArticleShare } from "@/components/details/article-share";
import { ActionLink } from "@/components/ui/action";
import styles from "@/components/details/details.module.css";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: "Article not found" };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/blog/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const author =
    team.find((person) => person.slug === article.authorSlug) ?? team[0];
  const related = articles.filter((item) => item.slug !== slug).slice(0, 2);
  return (
    <DetailShell template="blog">
      <article>
        <header className={styles.articleHeader}>
          <div className={styles.articleIntro}>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              <Link href="/blog">Insights &amp; resources</Link>
              <span aria-hidden="true">/</span>
              <span>Article</span>
            </nav>
            <div className={styles.articleLabel}>
              <span>{article.category}</span>
              <span>{articleReadingTime(article)}</span>
            </div>
            <h1>{article.title}</h1>
            <p className={styles.excerpt}>{article.excerpt}</p>
          </div>
        </header>
        <div className={styles.cover}>
          <div className="xag-section-inner">
            <Image
              src={article.image}
              alt={article.imageAlt}
              width={1600}
              height={1200}
              sizes="100vw"
              priority
            />
          </div>
        </div>
        <div className={styles.articleContent}>
          <div className={styles.readingLayout}>
            <aside
              className={styles.author}
              aria-label="Article author and sharing"
            >
              <span>Words by</span>
              <Link href={`/team/${author.slug}`} className={styles.authorLink}>
                <Image src={author.image} alt="" width={64} height={64} />
                <strong>{author.name}</strong>
                <small>{author.role}</small>
              </Link>
              <div className={styles.share}>
                <ArticleShare />
              </div>
            </aside>
            <div className={styles.prose}>
              {article.sections.map((section, index) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.points && (
                    <ul>
                      {section.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {index === 1 && (
                    <figure className={styles.editorialImage}>
                      <Image
                        src="/assets/6999797bcbe26172.webp"
                        alt="Contemporary commercial architecture with surrounding greenery"
                        width={1600}
                        height={1000}
                        sizes="(max-width:767px) 100vw, 720px"
                      />
                    </figure>
                  )}
                </section>
              ))}
              <div className={styles.proseFooter}>
                <ActionLink href="/blog">All articles</ActionLink>
                <ActionLink href="/contact">Talk to our team</ActionLink>
              </div>
            </div>
          </div>
        </div>
      </article>
      <section
        className={styles.related}
        aria-labelledby="recent-articles-heading"
      >
        <div className="xag-section-inner">
          <div className={styles.relatedHeader}>
            <div>
              <span className={styles.eyebrow}>Keep reading</span>
              <h2 id="recent-articles-heading">Recent articles</h2>
              <p>Insight from the people who work this market every day.</p>
            </div>
            <ActionLink href="/blog">All articles</ActionLink>
          </div>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </div>
      </section>
    </DetailShell>
  );
}
