import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediaHero } from "@/components/hero/MediaHero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { InteractiveContactSheet } from "@/components/projects/InteractiveContactSheet";
import { ServicesCatalog } from "@/components/services/ServicesCatalog";
import { MetricsBand } from "@/components/ui/MetricsBand";
import { PricingSection } from "@/components/pricing/PricingSection";
import { JournalCard } from "@/components/journal/JournalCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ContactCTA } from "@/components/layout/ContactCTA";
import { siteConfig } from "@/config/site";
import {
  getCapabilities,
  getContactSheetItems,
  getFaqs,
  getFeaturedProjects,
  getHeroScenes,
  getLatestArticles,
  getPricingPackages,
  getServices,
  getSharedMedia,
  getStudioMetrics,
  getTestimonials,
} from "@/lib/repositories";
import styles from "./page.module.css";

export default function HomePage() {
  const heroScenes = getHeroScenes();
  const featured = getFeaturedProjects();
  const services = getServices();
  const contactSheet = getContactSheetItems();
  const capabilities = getCapabilities();
  const metrics = getStudioMetrics();
  const packages = getPricingPackages();
  const testimonials = getTestimonials();
  const latestArticles = getLatestArticles(3);
  const homeFaqs = getFaqs("home");
  const aboutHero = getSharedMedia().aboutHero;

  return (
    <>
      {/* 1. Cinematic Hero */}
      <MediaHero scenes={heroScenes} />

      {/* 2. Featured Work (Asymmetrical editorial spread) */}
      <section className="section surface-light" aria-labelledby="featured-work-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Selected Work
            </span>
            <div className={styles.sectionHeaderRow}>
              <h2 id="featured-work-heading" className="heading-xl" style={{ maxWidth: "16ch" }}>
                Monographs in identity and web.
              </h2>
              <Link href="/projects" className="btn btn-secondary">
                All 7 Projects
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.featuredGrid}>
            {featured[0] && (
              <div className={styles.leadItem}>
                <ProjectCard project={featured[0]} variant="wide" priority />
              </div>
            )}
            {featured[1] && (
              <div className={styles.leftPair}>
                <ProjectCard project={featured[1]} variant="standard" />
              </div>
            )}
            {featured[2] && (
              <div className={styles.rightPair}>
                <ProjectCard project={featured[2]} variant="standard" />
              </div>
            )}
            {featured[3] && (
              <div className={styles.concludeItem}>
                <ProjectCard project={featured[3]} variant="feature" />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Studio Positioning Statement */}
      <section className="section surface-alt hairline-top" aria-labelledby="studio-statement-heading">
        <div className="container">
          <div className={styles.manifestoGrid} data-reveal="visible">
            <div className={styles.manifestoMedia}>
              <Image
                src={aboutHero.src}
                alt={aboutHero.alt}
                fill
                sizes="(min-width: 960px) 52vw, 100vw"
                quality={84}
              />
            </div>

            <div className={styles.manifestoBody}>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Studio Philosophy
              </span>
              <h2 id="studio-statement-heading" className="heading-lg">
                Structure before ornament. Motion with restraint.
              </h2>
              <p className={`body-lead ${styles.muted}`}>
                We partner with teams who value architectural clarity over disposable trends. Every project pairs original visual direction with semantic code, token discipline, and durable accessibility.
              </p>
              <div>
                <Link href="/about" className="btn btn-secondary">
                  Inside the Studio
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Creative Services */}
      <section className="section surface-light hairline-top" aria-labelledby="services-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Disciplines
            </span>
            <h2 id="services-heading" className="heading-xl" style={{ maxWidth: "18ch" }}>
              Five connected capabilities.
            </h2>
          </div>

          <ServicesCatalog services={services} />
        </div>
      </section>

      {/* 5. Interactive Visual Exploration (Drag / Touch / Keyboard Contact Sheet) */}
      <section className="section surface-dark" data-theme="dark" aria-label="Interactive visual exploration">
        <div className="container">
          <InteractiveContactSheet items={contactSheet} />
        </div>
      </section>

      {/* 6. Capabilities and Process */}
      <section className="section surface-light" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Capabilities
            </span>
            <h2 id="capabilities-heading" className="heading-lg" style={{ maxWidth: "22ch" }}>
              From positioning strategy to production verification.
            </h2>
          </div>

          <div className={styles.capGrid}>
            {capabilities.map((cap) => (
              <div key={cap.label} className={styles.capItem}>
                <h3 className={styles.capTitle}>{cap.label}</h3>
                <p className={styles.capDetail}>{cap.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Agency Credibility / Verified Build Facts */}
      {siteConfig.features.showExampleMetrics && (
        <section className="section-tight surface-alt hairline-top hairline-bottom" aria-labelledby="metrics-heading">
          <div className="container">
            <div style={{ marginBottom: "var(--space-6)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-3)", alignItems: "center" }}>
              <h2 id="metrics-heading" className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Repository & Archive Facts
              </h2>
              <span className="notice-badge">Verified build counts (no fabricated client claims)</span>
            </div>
            <MetricsBand metrics={metrics} />
          </div>
        </section>
      )}

      {/* 8. Service Packages */}
      <section className="section surface-light" aria-labelledby="packages-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Engagement Models
            </span>
            <div className={styles.sectionHeaderRow}>
              <h2 id="packages-heading" className="heading-xl" style={{ maxWidth: "18ch" }}>
                Transparent starting scopes.
              </h2>
              <span className="notice-badge">Example pricing for development</span>
            </div>
          </div>

          <PricingSection packages={packages} />
        </div>
      </section>

      {/* 9. Client Perspectives (Honest empty state when unverified) */}
      <section className="section-tight surface-alt hairline-top" aria-labelledby="perspectives-heading">
        <div className="container">
          <div className={styles.emptyTestimonial}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Client Perspectives
            </span>
            <h2 id="perspectives-heading" className="heading-md">
              {testimonials.length > 0
                ? "Selected partner reflections."
                : "Verified client quotes publish here once approved."}
            </h2>
            <p className={styles.muted}>
              {testimonials.length > 0
                ? "Every published endorsement links to an authorized engagement."
                : "This demonstration build intentionally omits fabricated testimonials. Add real, attributed partner quotes inside src/data/studio.ts before launching publicly."}
            </p>
          </div>
        </div>
      </section>

      {/* 10. Journal Previews */}
      <section className="section surface-light hairline-top" aria-labelledby="journal-heading">
        <div className="container">
          <div className={styles.sectionHeader}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Journal
            </span>
            <div className={styles.sectionHeaderRow}>
              <h2 id="journal-heading" className="heading-xl" style={{ maxWidth: "18ch" }}>
                Notes on systems and direction.
              </h2>
              <Link href="/blogs" className="btn btn-secondary">
                All 6 Essays
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className={styles.journalGrid}>
            {latestArticles.map((article) => (
              <JournalCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="section surface-alt hairline-top" aria-labelledby="faq-heading">
        <div className="container split-grid">
          <div style={{ gridColumn: "span 5" }}>
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              FAQ
            </span>
            <h2 id="faq-heading" className="heading-lg" style={{ marginTop: "var(--space-3)" }}>
              Common questions before starting.
            </h2>
          </div>
          <div style={{ gridColumn: "span 7" }}>
            <FAQAccordion items={homeFaqs} />
          </div>
        </div>
      </section>

      {/* 12. Shared Contact CTA */}
      <ContactCTA />
    </>
  );
}
