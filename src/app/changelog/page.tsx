import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Release history for Korta Studio application builds.",
};

const entries = [
  {
    version: "1.0.0",
    date: "2026-12-22",
    notes: [
      "Initial original implementation inspired by editorial agency architecture.",
      "Created complete warm stone, deep graphite, and vivid cobalt design token system.",
      "Built 7 concept case studies with 6-per-page pagination, 6 original journal essays, and related-content engine.",
      "Implemented accessible MediaHero tabs with 3 FFmpeg-rendered MP4 loops and reduced-motion fallbacks.",
      "Built custom ARIA listbox service selector inside ContactForm with client and server Zod validation.",
      "Added local development submission adapters, utility routes, sitemap, robots rules, and security headers.",
    ],
  },
];

export default function ChangelogPage() {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-10)", maxWidth: "860px" }}>
        <header style={{ display: "grid", gap: "var(--space-4)" }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Release History
          </span>
          <h1 className="heading-display">Changelog</h1>
        </header>

        {entries.map((entry) => (
          <article key={entry.version} style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "var(--space-6)", display: "grid", gap: "var(--space-4)" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "var(--space-2)", alignItems: "baseline" }}>
              <h2 className="heading-md">v{entry.version}</h2>
              <time dateTime={entry.date} style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>
                {entry.date}
              </time>
            </div>
            <ul style={{ display: "grid", gap: "var(--space-2)", listStyle: "disc", paddingLeft: "var(--space-5)", color: "var(--fg-secondary)" }}>
              {entry.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
