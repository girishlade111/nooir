export interface SeoMeta {
  title: string;
  description: string;
  ogImage?: string;
}

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  aspectRatio?: string;
  focalPoint?: string;
}

export interface HeroScene {
  id: string;
  index: string;
  label: string;
  sceneTitle: string;
  description: string;
  desktopVideo?: string;
  mobileVideo?: string;
  poster: string;
  alt: string;
  durationLabel?: string;
  attribution: string;
  autoplay: boolean;
}

export interface ProjectGalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  alt: string;
  caption: string;
  layout: "full" | "split-left" | "split-right";
  aspectRatio: string;
}

export interface ProjectOutcome {
  label: string;
  value: string;
  note: string;
  verified: boolean;
}

export interface ProjectCredit {
  role: string;
  name: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  client: string;
  industry: string;
  category: string;
  services: string[];
  year: string;
  duration: string;
  isConceptWork: boolean;
  coverImage: MediaAsset;
  heroMedia: MediaAsset;
  gallery: ProjectGalleryItem[];
  overview: string[];
  challenge: string[];
  approach: string[];
  solution: string[];
  outcomes: ProjectOutcome[];
  credits: ProjectCredit[];
  relatedProjectIds: string[];
  featured: boolean;
  sortOrder: number;
  published: boolean;
  publishedAt: string;
  updatedAt: string;
  seo: SeoMeta;
}

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; citation?: string }
  | { type: "figure"; src: string; alt: string; caption: string };

export interface Author {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  coverImage: MediaAsset;
  category: string;
  tags: string[];
  authorId: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  contentBlocks: ArticleBlock[];
  relatedArticleIds: string[];
  featured: boolean;
  published: boolean;
  seo: SeoMeta;
}

export interface Service {
  id: string;
  slug: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  media: MediaAsset;
  categories: string[];
  deliverables: string[];
  inquiryKey: string;
  sortOrder: number;
}

export interface PricingPackage {
  id: string;
  name: string;
  audience: string;
  description: string;
  priceLabel: string;
  currency: string;
  billingUnit: string;
  isExamplePricing: boolean;
  included: string[];
  limitations: string[];
  featured: boolean;
  ctaLabel: string;
  servicePreselect: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  initials: string;
  accentTone: "stone" | "graphite" | "cobalt" | "slate";
  isPlaceholder: boolean;
  sortOrder: number;
  published: boolean;
}

export interface Testimonial {
  id: string;
  quote: string;
  person: string;
  role: string;
  organization: string;
  isDemoContent: boolean;
  published: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  pages: ("home" | "about")[];
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
}

export interface StudioMetric {
  id: string;
  label: string;
  value: number;
  suffix: string;
  unit: string;
  note: string;
  verified: boolean;
}

export interface AwardItem {
  id: string;
  name: string;
  organization: string;
  project: string;
  category: string;
  year: string;
  verificationUrl?: string;
  published: boolean;
}
