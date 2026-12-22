import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "@playwright/test";

const localChromium = path.join(
  process.env.LOCALAPPDATA || "",
  "ms-playwright",
  "chromium-1260",
  "chrome-win64",
  "chrome.exe"
);

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 45_000,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:3000",
    headless: true,
    launchOptions: fs.existsSync(localChromium)
      ? { executablePath: localChromium }
      : undefined,
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3000",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    {
      name: "chromium",
      use: { browserName: "chromium" },
    },
  ],
});
