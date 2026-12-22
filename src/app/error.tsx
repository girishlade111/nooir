"use client";

import Link from "next/link";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-6)", maxWidth: "720px" }}>
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Runtime Error
        </span>
        <h1 className="heading-lg">Something interrupted this page.</h1>
        <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
          No data was lost. You can retry loading this route or return to the studio homepage.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <button type="button" className="btn btn-primary" onClick={() => reset()}>
            Retry View
          </button>
          <Link href="/" className="btn btn-secondary">
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
