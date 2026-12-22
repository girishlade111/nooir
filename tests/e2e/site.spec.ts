import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const mainRoutes = [
  "/",
  "/about",
  "/projects",
  "/projects?page=2",
  "/project/solis-grid-system",
  "/project/verge-archive",
  "/blogs",
  "/blogs/strategy-as-structural-grid-for-brand-identity",
  "/contact",
  "/style-guide",
  "/licenses",
  "/changelog",
  "/instructions",
  "/privacy",
  "/terms",
];

test.describe("Korta Studio end-to-end verification", () => {
  test("all primary, detail, and utility routes return 200 without console errors or horizontal overflow", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(String(err)));

    for (const route of mainRoutes) {
      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status(), `Route ${route} HTTP status`).toBe(200);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(overflow, `Horizontal overflow on ${route} at 1280px`).toBe(false);
    }

    expect(errors).toEqual([]);
  });

  test("mobile 375px viewport has no horizontal overflow and drawer opens/closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflow).toBe(false);

    const toggle = page.getByRole("button", { name: "Open navigation menu" });
    await toggle.click();
    const drawer = page.getByRole("dialog", { name: "Site navigation" });
    await expect(drawer).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
  });

  test("hero media tabs switch panels and play/pause toggles aria-pressed", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });

    const tab2 = page.getByRole("tab", { name: /Form & Drape/i });
    await tab2.click();
    await expect(tab2).toHaveAttribute("aria-selected", "true");
    await expect(page.getByText(/Scene 02/)).toBeVisible();

    const playToggle = page.getByRole("button", { name: /Pause background motion/i });
    if (await playToggle.isEnabled()) {
      await playToggle.click();
      await expect(page.getByRole("button", { name: /Play background motion/i })).toHaveAttribute("aria-pressed", "true");
    }
  });

  test("projects pagination displays 6 on page 1 and 7th project on page 2", async ({ page }) => {
    await page.goto("/projects", { waitUntil: "networkidle" });
    expect(await page.locator("article").count()).toBe(6);

    await page.getByRole("link", { name: "Page 2" }).click();
    await page.waitForURL("**/projects?page=2");
    expect(await page.locator("article").count()).toBe(1);
    await expect(page.getByRole("heading", { name: /Verge Archive/i })).toBeVisible();
  });

  test("contact form preselects service via query param, validates, and submits to local adapter", async ({ page }) => {
    await page.goto("/contact?service=motion-design", { waitUntil: "networkidle" });
    await expect(page.getByRole("button", { name: /Motion Design/i })).toBeVisible();

    // Test invalid submit shows error summary
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.locator("main").getByRole("alert")).toBeVisible();

    // Fill valid inquiry
    await page.getByLabel("First Name *").fill("Jordan");
    await page.getByLabel("Last Name *").fill("Ellis");
    await page.getByLabel("Email Address *").fill("jordan@example.com");
    await page.getByLabel("Project Summary *").fill("Motion identity direction for launch");
    await page.getByLabel("Project Details *").fill("Seeking a concise motion system and hero media guidelines for an upcoming studio website launch.");
    await page.getByLabel(/agree to share this inquiry/i).check();

    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByRole("heading", { name: "Inquiry Received" })).toBeVisible();
  });

  test("newsletter form validates and submits cleanly in local dev mode", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    await footer.getByLabel("Journal Dispatch").fill("reader@example.com");
    await footer.getByLabel(/occasional studio essays/i).check();
    await footer.getByRole("button", { name: "Subscribe" }).click();
    await expect(footer.getByRole("status")).toBeVisible();
  });

  test("FAQ expands and collapses cleanly", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const firstFaq = page.getByRole("button", { name: /What services does the studio focus on/i });
    await expect(firstFaq).toHaveAttribute("aria-expanded", "true");
    await firstFaq.click();
    await expect(firstFaq).toHaveAttribute("aria-expanded", "false");
  });

  test("axe-core automated accessibility scan passes with zero critical/serious violations on key pages", async ({ page }) => {
    for (const route of ["/", "/about", "/projects", "/blogs", "/contact"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      const severe = results.violations.filter((v) => v.impact === "critical" || v.impact === "serious");
      expect(severe, `Severe axe violations on ${route}: ${JSON.stringify(severe.map((v) => v.id))}`).toEqual([]);
    }
  });

  test("404 route returns custom not-found UI", async ({ page }) => {
    const res = await page.goto("/non-existent-route-check");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: /does not exist/i })).toBeVisible();
  });
});
