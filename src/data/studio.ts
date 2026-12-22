import type {
  AwardItem,
  FaqItem,
  PrincipleItem,
  StudioMetric,
  TeamMember,
  Testimonial,
} from "@/types/content";

export const studioMetrics: StudioMetric[] = [
  {
    id: "met-disciplines",
    label: "Core Disciplines",
    value: 5,
    suffix: "",
    unit: "services",
    note: "Brand, web, motion, direction, and interactive systems.",
    verified: true,
  },
  {
    id: "met-cases",
    label: "Showcase Studies",
    value: 7,
    suffix: "",
    unit: "concepts",
    note: "Original demonstration monographs in this build.",
    verified: true,
  },
  {
    id: "met-essays",
    label: "Journal Essays",
    value: 6,
    suffix: "",
    unit: "articles",
    note: "Original editorial essays authored for this archive.",
    verified: true,
  },
  {
    id: "met-states",
    label: "Target Standard",
    value: 100,
    suffix: "%",
    unit: "token-led",
    note: "Zero hardcoded brand hex values in UI components.",
    verified: true,
  },
];

export const principles: PrincipleItem[] = [
  {
    id: "pr-collab",
    title: "Direct Collaboration",
    description:
      "Senior designers and engineers stay inside the working thread from discovery to launch so intent never dilutes through handoff layers.",
  },
  {
    id: "pr-original",
    title: "Original Structure",
    description:
      "Every brand earns its own grid, rhythm, color polarity, and motion rules rather than borrowing trendy templates dressed in new logos.",
  },
  {
    id: "pr-craft",
    title: "Deliberate Craft",
    description:
      "We sweat line measures, optical spacing, image focal points, focus rings, and loading stability because details carry authority.",
  },
  {
    id: "pr-longevity",
    title: "Built to Outlast",
    description:
      "Semantic tokens, typed content collections, and accessible markup keep websites maintainable long after launch week.",
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: "tm-1",
    name: "Studio Director",
    role: "Creative Direction (Configurable Role)",
    bio: "Placeholder profile representing the studio's creative leadership, campaign art direction, and client discovery seat.",
    skills: ["Creative Direction", "Positioning", "Editorial Systems"],
    initials: "SD",
    accentTone: "graphite",
    isPlaceholder: true,
    sortOrder: 1,
    published: true,
  },
  {
    id: "tm-2",
    name: "Identity Lead",
    role: "Brand & Type Systems (Configurable Role)",
    bio: "Placeholder profile representing wordmark craft, typographic hierarchy, color token systems, and monograph design.",
    skills: ["Visual Identity", "Typography", "Print Direction"],
    initials: "IL",
    accentTone: "cobalt",
    isPlaceholder: true,
    sortOrder: 2,
    published: true,
  },
  {
    id: "tm-3",
    name: "Principal Engineer",
    role: "Frontend & Architecture (Configurable Role)",
    bio: "Placeholder profile representing Next.js architecture, accessibility engineering, performance audits, and CMS modeling.",
    skills: ["TypeScript", "Design Systems", "WCAG 2.2 AA"],
    initials: "PE",
    accentTone: "stone",
    isPlaceholder: true,
    sortOrder: 3,
    published: true,
  },
  {
    id: "tm-4",
    name: "Motion Designer",
    role: "Kinetic Systems (Configurable Role)",
    bio: "Placeholder profile representing timing tokens, compositor-friendly animation, hero loops, and reduced-motion design.",
    skills: ["GSAP", "Motion Direction", "Video Optimization"],
    initials: "MD",
    accentTone: "slate",
    isPlaceholder: true,
    sortOrder: 4,
    published: true,
  },
];

export const testimonials: Testimonial[] = [];

export const awards: AwardItem[] = [];

export const faqs: FaqItem[] = [
  {
    id: "faq-services",
    question: "What services does the studio focus on?",
    answer:
      "We work across five connected disciplines: brand identity, web design and engineering, motion design, creative direction, and interactive digital experiences. Most engagements combine at least two so identity and implementation stay unified.",
    pages: ["home", "about"],
  },
  {
    id: "faq-start",
    question: "How do we start a project inquiry?",
    answer:
      "Use the Contact page to share your project summary, relevant service focus, and optional timeline. Once connected to your production email provider, inquiries route directly to the studio desk for a scoping call.",
    pages: ["home", "about"],
  },
  {
    id: "faq-timelines",
    question: "How long does a typical engagement take?",
    answer:
      "Focused Foundation launches typically span four weeks. Multi-page Expansion websites with custom brand systems and CMS-ready collections usually take eight to ten weeks, depending on content readiness and review cadence.",
    pages: ["home", "about"],
  },
  {
    id: "faq-clients",
    question: "Who is the best fit for working together?",
    answer:
      "Architecture practices, cultural institutions, independent publishers, design-led hardware makers, and digital product teams looking for lasting clarity rather than disposable campaign templates.",
    pages: ["home", "about"],
  },
  {
    id: "faq-existing",
    question: "Can you refine an existing brand or website?",
    answer:
      "Yes. Many projects begin with a focused structural audit: tightening typography, rebuilding color tokens for contrast, optimizing heavy media, and refactoring navigation without throwing away hard-earned equity.",
    pages: ["home", "about"],
  },
];
