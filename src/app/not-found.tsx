import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section surface-light">
      <div className="container" style={{ display: "grid", gap: "var(--space-6)", maxWidth: "760px" }}>
        <span className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          404 / Route Not Found
        </span>
        <h1 className="heading-xl">This page does not exist in the archive.</h1>
        <p className="body-lead" style={{ color: "var(--fg-secondary)" }}>
          The URL may have changed or been removed. Browse the main studio sections below.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-3)" }}>
          <Link href="/" className="btn btn-primary">
            Back to Home
          </Link>
          <Link href="/projects" className="btn btn-secondary">
            View Work Archive
          </Link>
          <Link href="/blogs" className="btn btn-secondary">
            Read Journal
          </Link>
        </div>
      </div>
    </section>
  );
}
