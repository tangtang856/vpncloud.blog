import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

const INDEXNOW_KEY = "a7f3c9d1e4b842f09c6a1d8e3f5b7024";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

const STATIC_DIRS = [
  "css",
  "js",
  "assets",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

const STATIC_FILES = [
  "index.html",
  "404.html",
  "sitemap.xml",
  "sitemap-index.xml",
  "robots.txt",
  `${INDEXNOW_KEY}.txt`
];

function main() {
  // Clean and recreate dist/
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  for (const dir of STATIC_DIRS) {
    const src = path.join(ROOT, dir);
    if (fs.existsSync(src)) {
      fs.cpSync(src, path.join(DIST, dir), { recursive: true });
    }
  }

  for (const file of STATIC_FILES) {
    const src = path.join(ROOT, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(DIST, file));
    }
  }

  console.log("Static production bundle copied to dist/ (pure HTML + native CSS + vanilla JS).");

  // Run automated QA against dist/
  execSync("npx tsx scripts/validate-content.ts --dist", { stdio: "inherit" });
  execSync("npx tsx scripts/check-links.ts --dist", { stdio: "inherit" });
  execSync("npx tsx scripts/audit-seo.ts --dist", { stdio: "inherit" });
}

main();
