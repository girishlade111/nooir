import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/content";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  variant?: "wide" | "feature" | "standard";
  priority?: boolean;
}

export function ProjectCard({
  project,
  variant = "standard",
  priority = false,
}: ProjectCardProps) {
  const aspectClass =
    variant === "wide"
      ? styles.aspectWide
      : variant === "feature"
        ? styles.aspectFeature
        : styles.aspectTall;

  return (
    <article className={styles.card} data-reveal="visible">
      <Link
        href={`/project/${project.slug}`}
        className={`${styles.mediaLink} ${aspectClass}`}
        aria-label={`View case study: ${project.title}`}
      >
        <Image
          src={project.coverImage.src}
          alt={project.coverImage.alt}
          fill
          priority={priority}
          sizes={
            variant === "wide"
              ? "(min-width: 1024px) 1280px, 100vw"
              : variant === "feature"
                ? "(min-width: 1024px) 68vw, 100vw"
                : "(min-width: 768px) 48vw, 100vw"
          }
          quality={84}
          className={styles.image}
          style={{ objectPosition: project.coverImage.focalPoint || "50% 50%" }}
        />
        {project.isConceptWork && (
          <span className={styles.conceptBadge}>Concept Study</span>
        )}
      </Link>

      <div className={styles.meta}>
        <span>{project.category}</span>
        <span className="tabular-nums">{project.year}</span>
      </div>

      <h3 className={styles.title}>
        <Link href={`/project/${project.slug}`} className={styles.titleLink}>
          <span>{project.title}</span>
          <ArrowUpRight size={20} className={styles.arrow} aria-hidden="true" />
        </Link>
      </h3>

      <p className={styles.summary}>{project.summary}</p>
    </article>
  );
}
