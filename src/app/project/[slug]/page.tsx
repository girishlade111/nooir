import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import {
  getAllProjects,
  getProjectBySlug,
  getRelatedProjects,
} from "@/lib/repositories";
import styles from "./project.module.css";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.seo.title,
    description: project.seo.description,
    openGraph: {
      title: project.seo.title,
      description: project.seo.description,
      images: [{ url: project.coverImage.src, width: 1600, height: 900 }],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project, 2);

  return (
    <>
      <article className="section surface-light">
        <div className="container">
          <div style={{ marginBottom: "var(--space-6)" }}>
            <Link href="/projects" className="btn btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Work Archive</span>
            </Link>
          </div>

          <div style={{ display: "grid", gap: "var(--space-4)", maxWidth: "960px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center" }}>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {project.category}
              </span>
              {project.isConceptWork && (
                <span className="notice-badge">Concept Demonstration Study</span>
              )}
            </div>
            <h1 className="heading-display">{project.title}</h1>
            <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
              {project.subtitle}
            </p>
          </div>

          <div className={styles.heroMedia}>
            <Image
              src={project.heroMedia.src}
              alt={project.heroMedia.alt}
              fill
              priority
              sizes="100vw"
              quality={88}
            />
          </div>

          <dl className={styles.metaGrid}>
            <div>
              <dt className={styles.metaLabel}>Client / Context</dt>
              <dd className={styles.metaValue}>{project.client}</dd>
            </div>
            <div>
              <dt className={styles.metaLabel}>Industry</dt>
              <dd className={styles.metaValue}>{project.industry}</dd>
            </div>
            <div>
              <dt className={styles.metaLabel}>Services</dt>
              <dd className={styles.metaValue}>{project.services.join(", ")}</dd>
            </div>
            <div>
              <dt className={styles.metaLabel}>Year / Duration</dt>
              <dd className={`${styles.metaValue} tabular-nums`}>
                {project.year} / {project.duration}
              </dd>
            </div>
          </dl>

          <div className={styles.narrativeRow}>
            <h2 className="heading-md">Overview</h2>
            <div className={styles.narrativeBody}>
              {project.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className={styles.narrativeRow}>
            <h2 className="heading-md">Challenge</h2>
            <div className={styles.narrativeBody}>
              {project.challenge.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className={styles.narrativeRow}>
            <h2 className="heading-md">Approach</h2>
            <div className={styles.narrativeBody}>
              {project.approach.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          {project.gallery.length > 0 && (
            <section style={{ paddingBlock: "var(--space-10)", borderBottom: "1px solid var(--border-subtle)" }} aria-label="Project gallery">
              <div style={{ marginBottom: "var(--space-6)" }}>
                <span className="eyebrow">
                  <span className="eyebrow-dot" aria-hidden="true" />
                  Plates & Documentation
                </span>
              </div>
              <ProjectGallery items={project.gallery} />
            </section>
          )}

          <div className={styles.narrativeRow}>
            <h2 className="heading-md">Resolution & Credits</h2>
            <div style={{ display: "grid", gap: "var(--space-6)" }}>
              <div className={styles.narrativeBody}>
                {project.solution.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              {project.outcomes.length > 0 && (
                <div className={styles.outcomeGrid}>
                  {project.outcomes.map((out) => (
                    <div key={out.label} className={styles.outcomeCard}>
                      <span className={styles.metaLabel}>{out.label}</span>
                      <p className="heading-sm">{out.value}</p>
                      <p style={{ fontSize: "var(--text-xs)", color: "var(--fg-secondary)" }}>{out.note}</p>
                    </div>
                  ))}
                </div>
              )}

              <ul style={{ display: "grid", gap: "var(--space-2)", fontSize: "var(--text-sm)", color: "var(--fg-secondary)" }}>
                {project.credits.map((credit) => (
                  <li key={`${credit.role}-${credit.name}`}>
                    <strong style={{ color: "var(--fg-primary)" }}>{credit.role}:</strong> {credit.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section surface-alt hairline-top" aria-labelledby="related-projects-heading">
          <div className="container">
            <div style={{ marginBottom: "var(--space-8)" }}>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Continue Exploring
              </span>
              <h2 id="related-projects-heading" className="heading-lg" style={{ marginTop: "var(--space-3)" }}>
                Related studies
              </h2>
            </div>
            <div className={styles.relatedGrid}>
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} variant="feature" />
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactCTA />
    </>
  );
}
