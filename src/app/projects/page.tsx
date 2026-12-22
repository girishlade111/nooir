import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { siteConfig } from "@/config/site";
import { getPaginatedProjects } from "@/lib/repositories";
import styles from "./projects.module.css";

interface ProjectsPageProps {
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ searchParams }: ProjectsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const pageNum = Number(params.page || "1");
  const suffix = Number.isInteger(pageNum) && pageNum > 1 ? ` (Page ${pageNum})` : "";
  return {
    title: `Work Archive${suffix}`,
    description:
      "Paginated archive of original concept case studies across brand identity, web systems, motion, and digital experiences.",
  };
}

export default async function ProjectsPage({ searchParams }: ProjectsPageProps) {
  const params = await searchParams;
  const requestedPage = params.page ? Number(params.page) : 1;
  const result = getPaginatedProjects(requestedPage, siteConfig.pagination.projectsPerPage);

  return (
    <>
      <section className="section surface-light" aria-labelledby="projects-heading">
        <div className="container">
          <div style={{ display: "grid", gap: "var(--space-4)", marginBottom: "var(--space-10)", maxWidth: "900px" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Work Archive / {result.totalItems} Concept Studies
            </span>
            <h1 id="projects-heading" className="heading-display">
              Selected projects and monograph studies.
            </h1>
            <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
              Showing page {result.page} of {result.totalPages}. Every case study below is clearly marked as original concept demonstration work.
            </p>
          </div>

          {result.isInvalidPage && (
            <div className={styles.alertBox} role="status">
              Requested page parameter was outside the valid range. Displaying page 1 instead.
            </div>
          )}

          {result.items.length === 0 ? (
            <p>No published projects available yet.</p>
          ) : (
            <div className={styles.grid}>
              {result.items.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="feature"
                  priority={idx < 2 && result.page === 1}
                />
              ))}
            </div>
          )}

          <nav className={styles.pagination} aria-label="Projects pagination">
            <Link
              href={result.page <= 2 ? "/projects" : `/projects?page=${result.page - 1}`}
              className={`btn btn-secondary ${!result.hasPrev ? styles.disabled : ""}`}
              aria-disabled={!result.hasPrev}
              tabIndex={!result.hasPrev ? -1 : undefined}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Previous</span>
            </Link>

            <div className={styles.pageList}>
              {Array.from({ length: result.totalPages }, (_, i) => i + 1).map((num) => (
                <Link
                  key={num}
                  href={num === 1 ? "/projects" : `/projects?page=${num}`}
                  className={`${styles.pageLink} ${num === result.page ? styles.pageActive : ""}`}
                  aria-current={num === result.page ? "page" : undefined}
                  aria-label={`Page ${num}`}
                >
                  {num}
                </Link>
              ))}
            </div>

            <Link
              href={`/projects?page=${result.page + 1}`}
              className={`btn btn-secondary ${!result.hasNext ? styles.disabled : ""}`}
              aria-disabled={!result.hasNext}
              tabIndex={!result.hasNext ? -1 : undefined}
            >
              <span>Next</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
