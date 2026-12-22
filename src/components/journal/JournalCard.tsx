import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { calculateReadingTime, formatIsoDate } from "@/lib/repositories";
import type { Article } from "@/types/content";
import styles from "./JournalCard.module.css";

interface JournalCardProps {
  article: Article;
  priority?: boolean;
}

export function JournalCard({ article, priority = false }: JournalCardProps) {
  const readingMinutes = calculateReadingTime(article);

  return (
    <article className={styles.card}>
      <Link
        href={`/blogs/${article.slug}`}
        className={styles.mediaLink}
        aria-label={`Read article: ${article.title}`}
      >
        <Image
          src={article.coverImage.src}
          alt={article.coverImage.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
          quality={82}
          className={styles.image}
        />
      </Link>

      <div className={styles.meta}>
        <span>{article.category}</span>
        <span className="tabular-nums">
          {formatIsoDate(article.publishedAt)} / {readingMinutes} min read
        </span>
      </div>

      <h3 className={styles.title}>
        <Link href={`/blogs/${article.slug}`}>{article.title}</Link>
      </h3>

      <p className={styles.excerpt}>{article.excerpt}</p>

      <Link href={`/blogs/${article.slug}`} className={styles.readMore}>
        <span>Read Essay</span>
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}
