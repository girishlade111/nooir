import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getSharedMedia } from "@/lib/repositories";
import styles from "./ContactCTA.module.css";

const shortcuts = [
  { label: "Brand Identity", service: "brand-identity" },
  { label: "Web Systems", service: "web-design" },
  { label: "Motion Design", service: "motion-design" },
  { label: "Creative Direction", service: "creative-direction" },
];

export function ContactCTA() {
  const media = getSharedMedia().contactCta;

  return (
    <section className={`${styles.section} surface-dark`} data-theme="dark" aria-labelledby="global-cta-heading">
      <div className={styles.mediaBackdrop} aria-hidden="true">
        <Image
          src={media.src}
          alt=""
          fill
          sizes="100vw"
          quality={82}
        />
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.content}`}>
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          New Commissions
        </span>
        <h2 id="global-cta-heading" className={styles.headline}>
          Bring clarity to your next chapter.
        </h2>
        <p className={styles.lead}>
          Share your scope, launch window, or redesign challenge. Every inquiry starts with a focused structural conversation.
        </p>

        <div className={styles.actions}>
          <Link href="/contact" className="btn btn-primary">
            Start an Inquiry
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/projects" className="btn btn-secondary-dark">
            Browse Archive
          </Link>
        </div>

        <div className={styles.shortcuts} aria-label="Direct service inquiry shortcuts">
          {shortcuts.map((item) => (
            <Link
              key={item.service}
              href={`/contact?service=${item.service}`}
              className={styles.shortcutLink}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
