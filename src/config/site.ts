export const siteConfig = {
  brandName: "Korta",
  legalName: "Korta Studio (Configurable Placeholder Identity)",
  tagline: "Brand systems, editorial web, and kinetic identity.",
  description:
    "Independent creative digital agency designing structured brand identities, editorial websites, and architectural motion systems.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contactEmail: "hello@example-korta.studio",
  isPlaceholderBrand: true,
  timezone: "Europe/Zurich",
  timezoneLabel: "CET / Zurich (Configurable)",
  socialLinks: [
    { label: "Instagram", href: "https://example.com/instagram" },
    { label: "LinkedIn", href: "https://example.com/linkedin" },
    { label: "Behance", href: "https://example.com/behance" },
  ],
  navigation: [
    { label: "Home", href: "/" },
    { label: "Studio", href: "/about" },
    { label: "Work", href: "/projects" },
    { label: "Journal", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ],
  footerUtilityLinks: [
    { label: "Style Guide", href: "/style-guide" },
    { label: "Licenses", href: "/licenses" },
    { label: "Changelog", href: "/changelog" },
    { label: "Instructions", href: "/instructions" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  recruitment: {
    status: "closed" as "open" | "closed",
    headline: "Collaboration & Open Studio Roster",
    description:
      "We do not currently have listed full-time openings. We regularly collaborate with independent type designers, motion directors, and creative engineers on project engagements.",
    opportunities: [] as { role: string; location: string; type: string }[],
  },
  features: {
    showExampleMetrics: true,
    showDemoTestimonials: false,
    showAwardsSection: false,
  },
  pagination: {
    projectsPerPage: 6,
  },
  copyrightYear: 2026,
} as const;
