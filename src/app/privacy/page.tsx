import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy (Template Draft)",
  description: "Configurable privacy notice placeholder requiring legal review before live publication.",
};

export default function PrivacyPage() {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-6)", maxWidth: "740px" }}>
        <span className="notice-badge" style={{ justifySelf: "start" }}>Draft Placeholder: Legal Review Required</span>
        <h1 className="heading-xl">Privacy Policy</h1>
        <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
          This website ships without third-party analytics, tracking pixels, or external advertising scripts enabled by default.
        </p>
        <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
          In local development mode, Contact and Newsletter form submissions are validated in memory and are not delivered to external servers. Before launching publicly, replace this draft with legal counsel-approved policy text reflecting your actual jurisdiction, data retention periods, and email provider.
        </p>
      </div>
    </section>
  );
}
