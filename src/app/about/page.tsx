import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { MetricsBand } from "@/components/ui/MetricsBand";
import { siteConfig } from "@/config/site";
import {
  getAwards,
  getCapabilities,
  getFaqs,
  getPrinciples,
  getSharedMedia,
  getStudioMetrics,
  getTeamMembers,
} from "@/lib/repositories";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "Studio",
  description: "Agency philosophy, guiding principles, team structure, and capabilities at Korta Studio.",
};

const toneClass = {
  graphite: styles.toneGraphite,
  cobalt: styles.toneCobalt,
  stone: styles.toneStone,
  slate: styles.toneSlate,
};

export default function AboutPage() {
  const aboutHero = getSharedMedia().aboutHero;
  const metrics = getStudioMetrics();
  const principles = getPrinciples();
  const team = getTeamMembers();
  const capabilities = getCapabilities();
  const awards = getAwards();
  const faqs = getFaqs("about");

  return (
    <>
      <section className="section surface-light" aria-labelledby="about-heading">
        <div className={`container ${styles.heroGrid}`}>
          <div style={{ display: "grid", gap: "var(--space-5)", maxWidth: "920px" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              About Korta
            </span>
            <h1 id="about-heading" className="heading-display">
              An editorial practice built for lasting systems.
            </h1>
            <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
              We unite brand strategy, art direction, typography, and frontend engineering into one calm, accountable workflow.
            </p>
          </div>

          <div className={styles.heroMedia}>
            <Image
              src={aboutHero.src}
              alt={aboutHero.alt}
              fill
              priority
              sizes="100vw"
              quality={86}
            />
          </div>
        </div>
      </section>

      <section className="section surface-alt hairline-top" aria-labelledby="story-heading">
        <div className={`container ${styles.storyGrid}`}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Philosophy
            </span>
            <h2 id="story-heading" className="heading-lg" style={{ marginTop: "var(--space-3)" }}>
              Design systems that survive real teams.
            </h2>
          </div>
          <div style={{ display: "grid", gap: "var(--space-5)", color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)", maxWidth: "64ch" }}>
            <p>
              Great agency websites should never become fragile monuments that break the moment a team publishes a new case study or essay. We build behind clean typed collections, predictable spacing scales, and accessible UI states.
            </p>
            <p>
              This showcase uses an original configurable studio identity ({siteConfig.legalName}) so real business details, team portraits, verified outcomes, and client permissions can drop straight into central config files without rewriting layout templates.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight surface-light hairline-top" aria-labelledby="studio-facts-heading">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-3)", marginBottom: "var(--space-6)", alignItems: "center" }}>
            <h2 id="studio-facts-heading" className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Verified Build Metrics
            </h2>
            <span className="notice-badge">Measured from local collections</span>
          </div>
          <MetricsBand metrics={metrics} />
        </div>
      </section>

      <section className="section surface-alt hairline-top" aria-labelledby="principles-heading">
        <div className="container">
          <div style={{ marginBottom: "var(--space-8)" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Guiding Principles
            </span>
            <h2 id="principles-heading" className="heading-xl" style={{ marginTop: "var(--space-3)" }}>
              How decisions are made.
            </h2>
          </div>
          <div className={styles.principlesGrid}>
            {principles.map((item) => (
              <article key={item.id} className={styles.principleCard}>
                <h3 className="heading-sm">{item.title}</h3>
                <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)", maxWidth: "50ch" }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-light hairline-top" aria-labelledby="team-heading">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "var(--space-4)", marginBottom: "var(--space-8)" }}>
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Team Structure
              </span>
              <h2 id="team-heading" className="heading-xl" style={{ marginTop: "var(--space-3)" }}>
                Four core seats.
              </h2>
            </div>
            <span className="notice-badge">Configurable placeholder roles</span>
          </div>

          <div className={styles.teamGrid}>
            {team.map((member) => (
              <article key={member.id} className={styles.teamCard}>
                <div className={`${styles.portraitFrame} ${toneClass[member.accentTone]}`} aria-hidden="true">
                  {member.initials}
                </div>
                <div className={styles.teamBody}>
                  <h3 className="heading-sm">{member.name}</h3>
                  <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)", textTransform: "uppercase" }}>
                    {member.role}
                  </p>
                  <p style={{ fontSize: "var(--text-sm)", color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
                    {member.bio}
                  </p>
                  <div className={styles.skills}>
                    {member.skills.map((skill) => (
                      <span key={skill} className={styles.skillChip}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-dark" data-theme="dark" aria-labelledby="expertise-heading">
        <div className="container">
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Core Expertise
          </span>
          <h2 id="expertise-heading" className="heading-lg" style={{ marginTop: "var(--space-3)", marginBottom: "var(--space-8)" }}>
            Disciplines across brand and engineering.
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "var(--space-6)" }}>
            {capabilities.map((cap) => (
              <div key={cap.label} style={{ borderTop: "1px solid var(--border-dark)", paddingTop: "var(--space-4)", display: "grid", gap: "var(--space-2)" }}>
                <h3 className="heading-sm">{cap.label}</h3>
                <p style={{ color: "var(--fg-on-dark-secondary)", fontSize: "var(--text-sm)" }}>{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight surface-light hairline-top" aria-labelledby="recognition-heading">
        <div className={`container ${styles.storyGrid}`}>
          <div className={styles.mutedBox}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Recognition & Awards
            </span>
            <h2 id="recognition-heading" className="heading-md">
              {awards.length > 0 ? "Verified recognition" : "No awards listed in demo build."}
            </h2>
            <p style={{ color: "var(--fg-secondary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)" }}>
              {awards.length > 0
                ? "Listed awards link directly to awarding organizations."
                : "To avoid publishing unsupported claims, awards remain empty until verified records with source URLs are added to src/data/studio.ts."}
            </p>
          </div>

          <div className={styles.mutedBox}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Recruitment & Collaborators
            </span>
            <h2 className="heading-md">{siteConfig.recruitment.headline}</h2>
            <p style={{ color: "var(--fg-secondary)", fontSize: "var(--text-sm)", lineHeight: "var(--leading-relaxed)" }}>
              {siteConfig.recruitment.description}
            </p>
            <div>
              <Link href="/contact?service=other" className="btn btn-secondary">
                Introduce Yourself
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-alt hairline-top" aria-labelledby="about-faq-heading">
        <div className={`container ${styles.faqSplit}`}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              FAQ
            </span>
            <h2 id="about-faq-heading" className="heading-lg" style={{ marginTop: "var(--space-3)" }}>
              Working together.
            </h2>
          </div>
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
