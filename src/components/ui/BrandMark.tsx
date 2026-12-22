interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.625rem",
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        letterSpacing: "-0.04em",
        fontSize: compact ? "1.125rem" : "1.25rem",
        lineHeight: 1,
        textTransform: "uppercase",
      }}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect x="2" y="2" width="6" height="20" fill="currentColor" />
        <rect x="10" y="2" width="12" height="7" fill="var(--accent)" />
        <rect x="10" y="11" width="6" height="11" fill="currentColor" />
        <rect x="18" y="11" width="4" height="11" fill="currentColor" opacity="0.45" />
      </svg>
      <span>Korta</span>
    </span>
  );
}
