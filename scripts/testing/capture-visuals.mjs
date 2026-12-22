import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const OUT_DIR = path.resolve("research/reports/screenshots");
fs.mkdirSync(OUT_DIR, { recursive: true });

const localChromium = path.join(
  process.env.LOCALAPPDATA || "",
  "ms-playwright",
  "chromium-1260",
  "chrome-win64",
  "chrome.exe"
);

const base = "http://127.0.0.1:3000";
const targets = [
  { name: "home-desktop", url: "/", w: 1440, h: 900, full: true },
  { name: "home-hero-desktop", url: "/", w: 1440, h: 900, full: false },
  { name: "home-mobile", url: "/", w: 375, h: 812, full: false },
  { name: "about-desktop", url: "/about", w: 1440, h: 900, full: false },
  { name: "projects-desktop", url: "/projects", w: 1440, h: 900, full: false },
  { name: "project-detail-desktop", url: "/project/solis-grid-system", w: 1440, h: 900, full: false },
  { name: "blogs-desktop", url: "/blogs", w: 1440, h: 900, full: false },
  { name: "contact-desktop", url: "/contact", w: 1440, h: 900, full: false },
];

const browser = await chromium.launch({
  headless: true,
  executablePath: fs.existsSync(localChromium) ? localChromium : undefined,
});

try {
  for (const t of targets) {
    const context = await browser.newContext({ viewport: { width: t.w, height: t.h } });
    const page = await context.newPage();
    await page.goto(base + t.url, { waitUntil: "networkidle" });
    await page.waitForTimeout(350);
    const outPath = path.join(OUT_DIR, `${t.name}.png`);
    await page.screenshot({ path: outPath, fullPage: t.full });
    console.log("Captured:", outPath);
    await context.close();
  }
} finally {
  await browser.close();
}
