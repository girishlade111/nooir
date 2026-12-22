import fs from "node:fs";
import path from "node:path";

const errors = [];

function walk(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
}

const srcFiles = walk("src").filter((f) => /\.(ts|tsx|css|mjs)$/.test(f));

// 1. Check zero emoji, zero em-dash/en-dash, zero native <select>
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (emojiRe.test(content)) errors.push(`Emoji detected in ${file}`);
  if (content.includes("\u2014") || content.includes("\u2013")) {
    errors.push(`Em/en dash detected in ${file}`);
  }
  if (/\.tsx$/.test(file) && /<select[\s>]/i.test(content)) {
    errors.push(`Native <select> element detected in ${file}`);
  }
}

// 2. Check all referenced /assets/... paths exist in public/assets/...
const assetRefRe = /["'`](\/assets\/[^"'`]+)["'`]/g;
const checkedPaths = new Set();
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  for (const match of content.matchAll(assetRefRe)) {
    const ref = match[1];
    if (checkedPaths.has(ref)) continue;
    checkedPaths.add(ref);
    const full = path.join("public", ref);
    if (!fs.existsSync(full)) {
      errors.push(`Missing referenced asset: ${ref} (from ${file})`);
    }
  }
}

// 3. Check duplicate project/article slugs
const projectsSrc = fs.readFileSync("src/data/projects.ts", "utf8");
const projSlugs = [...projectsSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
if (new Set(projSlugs).size !== projSlugs.length) {
  errors.push("Duplicate project slugs detected.");
}

const articlesSrc = fs.readFileSync("src/data/articles.ts", "utf8");
const artSlugs = [...articlesSrc.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
if (new Set(artSlugs).size !== artSlugs.length) {
  errors.push("Duplicate article slugs detected.");
}

if (errors.length > 0) {
  console.error("Content & policy validation FAILED:");
  for (const e of errors) console.error(" -", e);
  process.exit(1);
}

console.log(
  `Validation PASSED: ${srcFiles.length} source files checked, ${checkedPaths.size} unique asset refs verified, ${projSlugs.length} unique project slugs, ${artSlugs.length} unique article slugs.`
);
