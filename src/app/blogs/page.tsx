import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JournalCard } from "@/components/journal/JournalCard";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { calculateReadingTime, formatIsoDate, getAllArticles } from "@/lib/repositories";
import styles from "./blogs.module.css";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Original essays on brand strategy, creative direction, typography, accessibility, and editorial web engineering.",
};

export default function BlogsPage() {
  const articles = getAllArticles();
  const lead = articles[0];
  const rest = articles.slice(1);

  return (
    <>
      <section className="section surface-light" aria-labelledby="journal-page-heading">
        <div className="container">
          <div style={{ display: "grid", gap: "var(--space-4)", marginBottom: "var(--space-10)", maxWidth: "880px" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Journal / {articles.length} Original Essays
            </span>
            <h1 id="journal-page-heading" className="heading-display">
              Notes on structure, craft, and digital systems.
            </h1>
            <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
              Working notes written for designers, engineers, and brand leaders building durable digital work.
            </p>
          </div>

          {lead && (
            <article className={styles.featuredSplit}>
              <Link href={`/blogs/${lead.slug}`} className={styles.featuredMedia} aria-label={`Read featured essay: ${lead.title}`}>
                <Image
                  src={lead.coverImage.src}
                  alt={lead.coverImage.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  quality={85}
                />
              </Link>
              <div className={styles.featuredBody}>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Featured / {lead.category}
                </span>
                <h2 className="heading-lg">
                  <Link href={`/blogs/${lead.slug}`}>{lead.title}</Link>
                </h2>
                <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
                  {lead.excerpt}
                </p>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)", textTransform: "uppercase" }}>
                  {formatIsoDate(lead.publishedAt)} / {calculateReadingTime(lead)} min read
                </p>
                <div>
                  <Link href={`/blogs/${lead.slug}`} className="btn btn-primary">
                    Read Featured Essay
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          <div className={styles.grid}>
            {rest.map((article) => (
              <JournalCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
