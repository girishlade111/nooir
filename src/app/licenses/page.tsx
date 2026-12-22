import type { Metadata } from "next";
import assetManifest from "../../../research/manifests/assets.json";

export const metadata: Metadata = {
  title: "Licenses",
  description: "Asset provenance, original generation logs, fonts, and usage permissions for Korta Studio.",
};

export default function LicensesPage() {
  const { totals, assets } = assetManifest;

  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-10)" }}>
        <header style={{ display: "grid", gap: "var(--space-4)", maxWidth: "820px" }}>
          <span className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Asset Provenance
          </span>
          <h1 className="heading-display">Licenses & Media Record</h1>
          <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
            No assets from the reference website (nooir.webflow.io) are redistributed or copied. Every media asset below is an original generated photograph, code-authored architectural plate, or FFmpeg-rendered motion derivative.
          </p>
        </header>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "var(--space-4)" }}>
          <div style={{ padding: "var(--space-5)", border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
            <p className="heading-md tabular-nums">{totals.generatedOriginals}</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>Original Generated Photos</p>
          </div>
          <div style={{ padding: "var(--space-5)", border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
            <p className="heading-md tabular-nums">{totals.authoredArtworkPlates}</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>Authored Architectural Plates</p>
          </div>
          <div style={{ padding: "var(--space-5)", border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
            <p className="heading-md tabular-nums">{totals.heroVideos}</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>Derived MP4 Hero Loops</p>
          </div>
          <div style={{ padding: "var(--space-5)", border: "1px solid var(--border-subtle)", backgroundColor: "var(--bg-surface)" }}>
            <p className="heading-md tabular-nums">{totals.totalManifestEntries}</p>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--fg-muted)" }}>Verified Manifest Entries</p>
          </div>
        </div>

        <div style={{ overflowX: "auto", border: "1px solid var(--border-subtle)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "var(--text-sm)" }}>
            <thead>
              <tr style={{ backgroundColor: "var(--bg-surface)", borderBottom: "1px solid var(--border-subtle)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", textTransform: "uppercase" }}>
                <th style={{ padding: "var(--space-3) var(--space-4)" }}>Asset ID</th>
                <th style={{ padding: "var(--space-3) var(--space-4)" }}>Type</th>
                <th style={{ padding: "var(--space-3) var(--space-4)" }}>Dimensions</th>
                <th style={{ padding: "var(--space-3) var(--space-4)" }}>Source</th>
                <th style={{ padding: "var(--space-3) var(--space-4)" }}>License</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((item) => (
                <tr key={item.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                  <td style={{ padding: "var(--space-3) var(--space-4)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" }}>{item.id}</td>
                  <td style={{ padding: "var(--space-3) var(--space-4)" }}>{item.mediaType}</td>
                  <td style={{ padding: "var(--space-3) var(--space-4)", fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)" }}>{item.optimizedDimensions}</td>
                  <td style={{ padding: "var(--space-3) var(--space-4)", color: "var(--fg-secondary)" }}>{item.source}</td>
                  <td style={{ padding: "var(--space-3) var(--space-4)", color: "var(--fg-secondary)" }}>{item.license}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: "grid", gap: "var(--space-3)", maxWidth: "70ch", color: "var(--fg-secondary)", fontSize: "var(--text-sm)" }}>
          <h2 className="heading-sm" style={{ color: "var(--fg-primary)" }}>Typography Licenses</h2>
          <p>
            Syne, DM Sans, and JetBrains Mono are loaded via Next.js font optimization (`next/font/google`) under their respective SIL Open Font License terms. Replace with commercial self-hosted WOFF2 files if required by future brand guidelines.
          </p>
        </div>
      </div>
    </section>
  );
}
