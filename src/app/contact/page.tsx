import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/ContactForm";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { siteConfig } from "@/config/site";
import { getServices } from "@/lib/repositories";
import { sanitizeServiceParam } from "@/lib/validation";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a brand identity, web system, motion, or creative direction inquiry with Korta Studio.",
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string | string[] }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService = sanitizeServiceParam(params.service);
  const serviceOptions = [
    ...getServices().map((s) => ({ value: s.inquiryKey, label: s.title })),
    { value: "other", label: "Other / General Inquiry" },
  ];

  return (
    <>
      <section className="section surface-light" aria-labelledby="contact-heading">
        <div className="container">
          <div style={{ display: "grid", gap: "var(--space-4)", marginBottom: "var(--space-10)", maxWidth: "820px" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Project Inquiry
            </span>
            <h1 id="contact-heading" className="heading-display">
              Tell us what you are building.
            </h1>
            <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
              Share a short overview, preferred discipline, and target schedule. Selecting a service or package elsewhere pre-fills the form safely below.
            </p>
          </div>

          <div className={styles.grid}>
            <div>
              <ContactForm serviceOptions={serviceOptions} initialService={initialService} />
            </div>

            <aside className={styles.infoPanel} aria-label="Studio contact details">
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Direct Details
              </span>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
                Contact delivery currently runs through the local development adapter. Configure environment credentials before directing production inquiries.
              </p>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Email (Placeholder)</span>
                <a href={`mailto:${siteConfig.contactEmail}`} style={{ fontWeight: 500 }}>
                  {siteConfig.contactEmail}
                </a>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Reference Time Zone</span>
                <span>{siteConfig.timezoneLabel}</span>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Disciplines</span>
                <span style={{ fontSize: "var(--text-sm)", color: "var(--fg-secondary)" }}>
                  Brand Identity, Web Design & Development, Motion Design, Creative Direction, Digital Experiences
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
