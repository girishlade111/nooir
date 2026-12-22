import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JournalCard } from "@/components/journal/JournalCard";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import {
  calculateReadingTime,
  formatIsoDate,
  getAllArticles,
  getArticleBySlug,
  getAuthorById,
  getRelatedArticles,
} from "@/lib/repositories";
import styles from "./article.module.css";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.seo.title,
    description: article.seo.description,
    openGraph: {
      type: "article",
      title: article.seo.title,
      description: article.seo.description,
      publishedTime: article.publishedAt,
      images: [{ url: article.coverImage.src, width: 1200, height: 900 }],
    },
  };
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const author = getAuthorById(article.authorId);
  const readingMinutes = calculateReadingTime(article);
  const related = getRelatedArticles(article, 3);

  return (
    <>
      <ReadingProgress />
      <article className="section surface-light">
        <div className="container">
          <div style={{ marginBottom: "var(--space-6)" }}>
            <Link href="/blogs" className="btn btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Journal</span>
            </Link>
          </div>

          <header style={{ display: "grid", gap: "var(--space-4)", maxWidth: "920px", marginInline: "auto" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {article.category}
            </span>
            <h1 className="heading-xl">{article.title}</h1>
            <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
              {article.subtitle}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)", textTransform: "uppercase" }}>
              <time dateTime={article.publishedAt}>{formatIsoDate(article.publishedAt)}</time>
              <span className="tabular-nums">{readingMinutes} min read</span>
              {author && <span>By {author.name}</span>}
            </div>
          </header>

          <div className={styles.heroMedia} style={{ maxWidth: "1080px", marginInline: "auto" }}>
            <Image
              src={article.coverImage.src}
              alt={article.coverImage.alt}
              fill
              priority
              sizes="(min-width: 1120px) 1080px, 100vw"
              quality={86}
            />
          </div>

          <div className={styles.prose}>
            {article.contentBlocks.map((block, idx) => {
              if (block.type === "paragraph") return <p key={idx}>{block.text}</p>;
              if (block.type === "heading") {
                return block.level === 2 ? (
                  <h2 key={idx} className={`heading-md ${styles.proseHeading}`}>
                    {block.text}
                  </h2>
                ) : (
                  <h3 key={idx} className={`heading-sm ${styles.proseHeading}`}>
                    {block.text}
                  </h3>
                );
              }
              if (block.type === "list") {
                return (
                  <ul key={idx} className={styles.proseList}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote key={idx} className={styles.proseQuote}>
                    <p>{block.text}</p>
                    {block.citation && <cite>{block.citation}</cite>}
                  </blockquote>
                );
              }
              return (
                <figure key={idx} style={{ margin: 0, display: "grid", gap: "var(--space-2)" }}>
                  <div style={{ position: "relative", aspectRatio: "16 / 9", border: "1px solid var(--border-subtle)" }}>
                    <Image src={block.src} alt={block.alt} fill sizes="64ch" />
                  </div>
                  <figcaption style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>
                    {block.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section surface-alt hairline-top" aria-labelledby="related-articles-heading">
          <div className="container">
            <div style={{ marginBottom: "var(--space-8)" }}>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Related Reading
              </span>
              <h2 id="related-articles-heading" className="heading-lg" style={{ marginTop: "var(--space-3)" }}>
                More from the journal
              </h2>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <JournalCard key={item.id} article={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
