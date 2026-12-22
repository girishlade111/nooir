import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Instructions",
  description: "Developer and editor guide for configuring Korta Studio content, assets, and form delivery.",
};

const steps = [
  {
    title: "1. Replace Brand Identity",
    body: "Edit src/config/site.ts to configure brand name, legal name, contact email, social URLs, timezone, and optional feature toggles (showDemoTestimonials, showAwardsSection).",
  },
  {
    title: "2. Manage Portfolio & Journal Collections",
    body: "Add or update project records in src/data/projects.ts and essays in src/data/articles.ts. Run npm run validate:content to catch duplicate slugs or missing media paths.",
  },
  {
    title: "3. Connect Production Form Delivery",
    body: "Set CONTACT_WEBHOOK_URL, NEWSLETTER_WEBHOOK_URL, and optional bearer token environment variables in your host environment. Until set, forms use the safe local development adapter.",
  },
  {
    title: "4. Enable Search Indexing Only in Production",
    body: "Keep NEXT_PUBLIC_ALLOW_INDEXING unset during staging. Set NEXT_PUBLIC_ALLOW_INDEXING=true and NEXT_PUBLIC_SITE_URL to your canonical domain when launching publicly.",
  },
];

export default function InstructionsPage() {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-10)", maxWidth: "860px" }}>
        <header style={{ display: "grid", gap: "var(--space-4)" }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Documentation
          </span>
          <h1 className="heading-display">Instructions</h1>
          <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
            Practical configuration guide for adapting this codebase to a live agency domain.
          </p>
        </header>

        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          {steps.map((step) => (
            <article key={step.title} style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "var(--space-5)", display: "grid", gap: "var(--space-2)" }}>
              <h2 className="heading-sm">{step.title}</h2>
              <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
