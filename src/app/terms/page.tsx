import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use (Template Draft)",
  description: "Configurable terms placeholder requiring legal review before live publication.",
};

export default function TermsPage() {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-6)", maxWidth: "740px" }}>
        <span className="notice-badge" style={{ justifySelf: "start" }}>Draft Placeholder: Legal Review Required</span>
        <h1 className="heading-xl">Terms of Use</h1>
        <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
          Portfolio items labeled Concept Study and pricing values marked as example estimates are demonstration records only and do not represent binding commercial offers, completed client commissions, or verified legal claims.
        </p>
        <p style={{ color: "var(--fg-secondary)", lineHeight: "var(--leading-relaxed)" }}>
          Replace this placeholder page with jurisdiction-appropriate terms reviewed by your legal advisor prior to accepting live client inquiries.
        </p>
      </div>
    </section>
  );
}
