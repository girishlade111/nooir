import { describe, expect, it } from "vitest";
import {
  calculateReadingTime,
  getAllArticles,
  getAllProjects,
  getFeaturedProjects,
  getPaginatedProjects,
  getRelatedArticles,
  getRelatedProjects,
} from "@/lib/repositories";
import { contactSchema, newsletterSchema, sanitizeServiceParam } from "@/lib/validation";

describe("Projects repository", () => {
  it("contains 7 unique published projects", () => {
    const all = getAllProjects();
    expect(all.length).toBe(7);
    expect(new Set(all.map((p) => p.slug)).size).toBe(7);
  });

  it("returns 4 featured projects", () => {
    expect(getFeaturedProjects().length).toBe(4);
  });

  it("paginates 6 on page 1 and 1 on page 2 with no overlap", () => {
    const p1 = getPaginatedProjects(1, 6);
    const p2 = getPaginatedProjects(2, 6);
    expect(p1.items.length).toBe(6);
    expect(p1.hasNext).toBe(true);
    expect(p1.hasPrev).toBe(false);
    expect(p2.items.length).toBe(1);
    expect(p2.hasNext).toBe(false);
    expect(p2.hasPrev).toBe(true);

    const p1Ids = new Set(p1.items.map((p) => p.id));
    expect(p1Ids.has(p2.items[0].id)).toBe(false);
  });

  it("handles invalid pagination safely", () => {
    const invalid = getPaginatedProjects(99, 6);
    expect(invalid.isInvalidPage).toBe(true);
    expect(invalid.page).toBe(1);
    expect(invalid.items.length).toBe(6);
  });

  it("excludes self from related projects", () => {
    const first = getAllProjects()[0];
    const related = getRelatedProjects(first, 2);
    expect(related.length).toBe(2);
    expect(related.some((p) => p.id === first.id)).toBe(false);
  });
});

describe("Journal repository", () => {
  it("contains 6 unique published articles with reading times >= 1", () => {
    const all = getAllArticles();
    expect(all.length).toBe(6);
    expect(new Set(all.map((a) => a.slug)).size).toBe(6);
    for (const article of all) {
      expect(calculateReadingTime(article)).toBeGreaterThanOrEqual(1);
    }
  });

  it("excludes self from related articles deterministically", () => {
    const first = getAllArticles()[0];
    const relA = getRelatedArticles(first, 3).map((a) => a.id);
    const relB = getRelatedArticles(first, 3).map((a) => a.id);
    expect(relA).toEqual(relB);
    expect(relA.includes(first.id)).toBe(false);
  });
});

describe("Validation schemas", () => {
  it("validates a complete contact inquiry", () => {
    const parsed = contactSchema.safeParse({
      firstName: "Avery",
      lastName: "Rowe",
      email: "avery@example.com",
      projectSummary: "Identity refresh and archive site",
      service: "web-design",
      message: "Looking for a structured brand identity and responsive editorial website for our studio.",
      consent: true,
      website: "",
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects invalid email and missing consent", () => {
    const parsed = contactSchema.safeParse({
      firstName: "Avery",
      lastName: "Rowe",
      email: "not-an-email",
      projectSummary: "Short",
      service: "web-design",
      message: "Valid length message explaining scope clearly.",
      consent: false,
      website: "",
    });
    expect(parsed.success).toBe(false);
  });

  it("validates newsletter subscription and rejects honeypot", () => {
    expect(newsletterSchema.safeParse({ email: "test@example.com", consent: true, website: "" }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: "test@example.com", consent: true, website: "http://spam.test" }).success).toBe(false);
  });

  it("sanitizes unknown service query parameter to default", () => {
    expect(sanitizeServiceParam("motion-design")).toBe("motion-design");
    expect(sanitizeServiceParam("invalid-script-inject")).toBe("web-design");
  });
});
