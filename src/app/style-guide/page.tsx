import type { Metadata } from "next";
import Link from "next/link";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { BrandMark } from "@/components/ui/BrandMark";

export const metadata: Metadata = {
  title: "Style Guide",
  description: "Live token, typography, surface, button, and component reference for Korta Studio.",
};

const swatches = [
  { name: "Page Background", token: "--bg-page", value: "#F4F2EC" },
  { name: "Surface Alt", token: "--bg-surface", value: "#EAE6DC" },
  { name: "Deep Graphite", token: "--bg-dark", value: "#141618" },
  { name: "Primary Ink", token: "--fg-primary", value: "#16181A" },
  { name: "Vivid Cobalt", token: "--accent", value: "#1F4BFF" },
  { name: "Cobalt (Dark)", token: "--accent-on-dark", value: "#5C7EFF" },
];

const demoFaqs = [
  {
    id: "sg-faq-1",
    question: "Live Accordion Primitive",
    answer: "Rendered using the exact production FAQAccordion component with aria-expanded and keyboard support.",
    pages: ["home" as const],
  },
];

export default function StyleGuidePage() {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-16)" }}>
        <header style={{ display: "grid", gap: "var(--space-4)", maxWidth: "780px" }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Design System Reference
          </span>
          <h1 className="heading-display">Style Guide</h1>
          <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
            Production tokens, typographic scale, surfaces, controls, and interactive primitives rendered live from src/styles/tokens.css.
          </p>
        </header>

        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          <h2 className="heading-md hairline-bottom" style={{ paddingBottom: "var(--space-3)" }}>
            Brand Mark
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-8)", alignItems: "center" }}>
            <div style={{ padding: "var(--space-6)", border: "1px solid var(--border-subtle)" }}>
              <BrandMark />
            </div>
            <div style={{ padding: "var(--space-6)", backgroundColor: "var(--bg-dark)", color: "var(--fg-on-dark)" }}>
              <BrandMark />
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gap: "var(--space-6)" }}>
          <h2 className="heading-md hairline-bottom" style={{ paddingBottom: "var(--space-3)" }}>
            Color Tokens
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "var(--space-4)" }}>
            {swatches.map((swatch) => (
              <div key={swatch.token} style={{ border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface-elevated)" }}>
                <div style={{ height: "96px", backgroundColor: `var(${swatch.token})`, borderBottom: "1px solid var(--border-subtle)" }} />
                <div style={{ padding: "var(--space-4)", display: "grid", gap: "var(--space-1)" }}>
                  <strong style={{ fontSize: "var(--text-sm)" }}>{swatch.name}</strong>
                  <code style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>{swatch.token}</code>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-secondary)" }}>{swatch.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <h2 className="heading-md hairline-bottom" style={{ paddingBottom: "var(--space-3)" }}>
            Typography Scale
          </h2>
          <p className="heading-display">Display Scale (Syne)</p>
          <p className="heading-xl">Heading XL</p>
          <p className="heading-lg">Heading LG</p>
          <p className="heading-md">Heading MD</p>
          <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
            Body lead paragraph rendered in DM Sans with comfortable 64ch maximum line measure.
          </p>
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Eyebrow / JetBrains Mono Metadata
          </p>
        </div>

        <div style={{ display: "grid", gap: "var(--space-5)" }}>
          <h2 className="heading-md hairline-bottom" style={{ paddingBottom: "var(--space-3)" }}>
            Buttons & States
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center" }}>
            <Link href="/contact" className="btn btn-primary">Primary Action</Link>
            <Link href="/projects" className="btn btn-secondary">Secondary Action</Link>
            <button type="button" className="btn btn-primary" disabled>Disabled Primary</button>
            <span className="notice-badge">Status Badge</span>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)", alignItems: "center", padding: "var(--space-6)", backgroundColor: "var(--bg-dark)", color: "var(--fg-on-dark)" }} data-theme="dark">
            <Link href="/contact" className="btn btn-primary">Dark Primary</Link>
            <Link href="/projects" className="btn btn-secondary-dark">Dark Secondary</Link>
            <span className="notice-badge">Dark Badge</span>
          </div>
        </div>

        <div style={{ display: "grid", gap: "var(--space-5)", maxWidth: "760px" }}>
          <h2 className="heading-md hairline-bottom" style={{ paddingBottom: "var(--space-3)" }}>
            Accordion Primitive
          </h2>
          <FAQAccordion items={demoFaqs} />
        </div>
      </div>
    </section>
  );
}
