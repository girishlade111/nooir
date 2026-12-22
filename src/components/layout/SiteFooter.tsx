import Link from "next/link";
import { BrandMark } from "@/components/ui/BrandMark";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { siteConfig } from "@/config/site";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={`${styles.footer} surface-dark`} data-theme="dark">
      <div className="container">
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <BrandMark />
            <p className={styles.summary}>{siteConfig.description}</p>
            <a href={`mailto:${siteConfig.contactEmail}`} className={styles.emailLink}>
              {siteConfig.contactEmail}
            </a>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className={styles.colHeading}>Navigation</h2>
            <ul className={styles.linkList}>
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={styles.footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.colHeading}>Channels</h2>
            <ul className={styles.linkList}>
              {siteConfig.socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className={styles.footerLink}
                    rel="noreferrer noopener"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.newsletterCol}>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.wordmarkWrap} aria-hidden="true">
          <p className={styles.wordmark}>Korta</p>
          <div className={styles.wordmarkRule}>
            <span className={styles.wordmarkRuleBar} />
          </div>
        </div>

        <div className={styles.bottomRow}>
          <p>
            {siteConfig.copyrightYear} {siteConfig.legalName}
          </p>
          <nav className={styles.utilityLinks} aria-label="Utility links">
            {siteConfig.footerUtilityLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
