import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import type { PricingPackage } from "@/types/content";
import styles from "./PricingSection.module.css";

interface PricingSectionProps {
  packages: PricingPackage[];
}

export function PricingSection({ packages }: PricingSectionProps) {
  return (
    <div className={styles.grid}>
      {packages.map((pkg) => (
        <article
          key={pkg.id}
          className={`${styles.card} ${pkg.featured ? `${styles.cardFeatured} surface-dark` : ""}`}
          data-theme={pkg.featured ? "dark" : undefined}
        >
          <div className={styles.top}>
            <div className={styles.tierRow}>
              <h3 className={styles.tierName}>{pkg.name}</h3>
              {pkg.featured && <span className="notice-badge">Recommended</span>}
            </div>
            <p className={styles.audience}>{pkg.audience}</p>
          </div>

          <div className={styles.priceBlock}>
            <p className={styles.price}>{pkg.priceLabel}</p>
            <p className={styles.unit}>
              {pkg.billingUnit} {pkg.isExamplePricing ? "(confirm before publishing)" : ""}
            </p>
          </div>

          <p className={styles.desc}>{pkg.description}</p>

          <ul className={styles.list}>
            {pkg.included.map((item) => (
              <li key={item}>
                <Check size={16} className={styles.check} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {pkg.limitations.length > 0 && (
            <p className={styles.notes}>Notes: {pkg.limitations.join(" ")}</p>
          )}

          <div className={styles.footer}>
            <Link
              href={`/contact?service=${pkg.servicePreselect}`}
              className={`btn ${pkg.featured ? "btn-primary" : "btn-secondary"}`}
              style={{ width: "100%" }}
            >
              {pkg.ctaLabel}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
