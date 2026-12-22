import { articles, authors } from "@/data/articles";
import { heroScenes, contactSheetItems, sharedMedia } from "@/data/media";
import { projects } from "@/data/projects";
import { capabilities, pricingPackages, services } from "@/data/services";
import {
  awards,
  faqs,
  principles,
  studioMetrics,
  teamMembers,
  testimonials,
} from "@/data/studio";
import type { Article, Author, Project } from "@/types/content";

export function getAllProjects(): Project[] {
  return [...projects]
    .filter((p) => p.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured).slice(0, 4);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getPaginatedProjects(page: number, perPage: number) {
  const all = getAllProjects();
  const totalItems = all.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / perPage));
  const validPage = Number.isFinite(page) && Number.isInteger(page) && page >= 1 && page <= totalPages;
  const safePage = validPage ? page : 1;
  const start = (safePage - 1) * perPage;
  const items = all.slice(start, start + perPage);
  return {
    items,
    page: safePage,
    perPage,
    totalItems,
    totalPages,
    hasPrev: safePage > 1,
    hasNext: safePage < totalPages,
    isInvalidPage: !validPage && page !== 1,
  };
}

export function getRelatedProjects(current: Project, limit = 2): Project[] {
  const candidates = getAllProjects().filter((p) => p.id !== current.id);
  const explicitIds = new Set(current.relatedProjectIds);

  return candidates
    .map((candidate) => {
      let score = 0;
      if (explicitIds.has(candidate.id)) score += 100;
      if (candidate.category === current.category) score += 20;
      const sharedServices = candidate.services.filter((s) =>
        current.services.includes(s)
      ).length;
      score += sharedServices * 8;
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.candidate.publishedAt.localeCompare(a.candidate.publishedAt);
    })
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getAllArticles(): Article[] {
  return [...articles]
    .filter((a) => a.published)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getLatestArticles(count = 3): Article[] {
  return getAllArticles().slice(0, count);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return getAllArticles().find((a) => a.slug === slug);
}

export function getAuthorById(id: string): Author | undefined {
  return authors.find((a) => a.id === id);
}

export function calculateReadingTime(article: Article): number {
  const words = article.contentBlocks
    .map((block) => {
      if (block.type === "paragraph" || block.type === "heading" || block.type === "quote") {
        return block.text;
      }
      if (block.type === "list") return block.items.join(" ");
      return block.caption;
    })
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function getRelatedArticles(current: Article, limit = 3): Article[] {
  const candidates = getAllArticles().filter((a) => a.id !== current.id);
  const explicitIds = new Set(current.relatedArticleIds);

  return candidates
    .map((candidate) => {
      let score = 0;
      if (explicitIds.has(candidate.id)) score += 100;
      if (candidate.category === current.category) score += 20;
      const sharedTags = candidate.tags.filter((t) =>
        current.tags.includes(t)
      ).length;
      score += sharedTags * 10;
      return { candidate, score };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return b.candidate.publishedAt.localeCompare(a.candidate.publishedAt);
    })
    .slice(0, limit)
    .map((entry) => entry.candidate);
}

export function getServices() {
  return [...services].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getValidServiceKeys(): string[] {
  return [...services.map((s) => s.inquiryKey), "other"];
}

export function getPricingPackages() {
  return pricingPackages;
}

export function getCapabilities() {
  return capabilities;
}

export function getFaqs(page: "home" | "about") {
  return faqs.filter((item) => item.pages.includes(page));
}

export function getPrinciples() {
  return principles;
}

export function getStudioMetrics() {
  return studioMetrics.filter((m) => m.verified);
}

export function getTeamMembers() {
  return [...teamMembers]
    .filter((m) => m.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getTestimonials() {
  return testimonials.filter((t) => t.published);
}

export function getAwards() {
  return awards.filter((a) => a.published);
}

export function getHeroScenes() {
  return heroScenes;
}

export function getContactSheetItems() {
  return contactSheetItems;
}

export function getSharedMedia() {
  return sharedMedia;
}

export function formatIsoDate(dateString: string): string {
  const parsed = new Date(`${dateString}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  }).format(parsed);
}
