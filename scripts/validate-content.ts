import fs from "node:fs";
import path from "node:path";
import { airports } from "../src/data/airports.ts";
import { articles, glossaryItems, guides } from "../src/data/content.ts";

const ROOT = process.cwd();
const TARGET_DIR = process.argv.includes("--dist") ? path.join(ROOT, "dist") : ROOT;

function main() {
  const errors: string[] = [];

  // 1. Validate airports database
  const slugs = new Set<string>();
  for (const a of airports) {
    if (!a.id || !a.slug || !a.name || !a.description) {
      errors.push(`[Airport Missing Core Fields] ${a.slug || "unknown"}`);
    }
    if (slugs.has(a.slug)) errors.push(`[Duplicate Airport Slug] ${a.slug}`);
    slugs.add(a.slug);
    if (!a.plans || a.plans.length === 0) errors.push(`[Airport Missing Plans] ${a.slug}`);
    if (!a.sources || a.sources.length === 0) errors.push(`[Airport Missing Sources] ${a.slug}`);
    if (a.testStatus === "tested") {
      errors.push(`[Unexpected Tested Status] ${a.slug} marked tested without live test harness`);
    }
  }

  // 2. Verify js/airports-data.js stays in sync with src/data/airports.ts
  const jsDataPath = path.join(TARGET_DIR, "js/airports-data.js");
  if (!fs.existsSync(jsDataPath)) {
    errors.push("[Missing js/airports-data.js]");
  } else {
    const jsRaw = fs.readFileSync(jsDataPath, "utf-8");
    const expected = `window.VPNCLOUD_AIRPORTS = ${JSON.stringify(airports, null, 2)};\n`;
    if (jsRaw !== expected) {
      errors.push("[Out of Sync] js/airports-data.js does not match src/data/airports.ts");
    }
  }

  // 3. Check required trust pages & first-phase content counts
  const requiredPaths = [
    "index.html",
    "recommend/index.html",
    "ranking/overall/index.html",
    "ranking/value/index.html",
    "ranking/budget/index.html",
    "ranking/stable/index.html",
    "compare/index.html",
    "about/index.html",
    "contact/index.html",
    "editorial-policy/index.html",
    "privacy-policy/index.html",
    "disclaimer/index.html",
    "404.html"
  ];
  for (const p of requiredPaths) {
    const full = path.join(TARGET_DIR, p);
    if (!fs.existsSync(full)) {
      errors.push(`[Missing Required Page] ${p}`);
      continue;
    }
    const textOnly = fs
      .readFileSync(full, "utf-8")
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (textOnly.length < 180) {
      errors.push(`[Thin or Blank Page] ${p} (${textOnly.length} chars)`);
    }
  }

  if (airports.length < 14) errors.push(`[Insufficient Airport Profiles] ${airports.length} < 14`);
  if (guides.length < 30) errors.push(`[Insufficient Guides] ${guides.length} < 30`);
  if (articles.length < 100) errors.push(`[Insufficient Articles] ${articles.length} < 100`);
  if (glossaryItems.length < 5) errors.push(`[Insufficient Glossary Items] ${glossaryItems.length} < 5`);

  const articleSlugs = new Set<string>();
  const articleTitles = new Set<string>();
  for (const ar of articles) {
    if (articleSlugs.has(ar.slug)) errors.push(`[Duplicate Article Slug] ${ar.slug}`);
    if (articleTitles.has(ar.title)) errors.push(`[Duplicate Article Title] ${ar.title}`);
    articleSlugs.add(ar.slug);
    articleTitles.add(ar.title);
  }

  const guideSlugs = new Set<string>();
  const guideTitles = new Set<string>();
  for (const g of guides) {
    if (guideSlugs.has(g.slug)) errors.push(`[Duplicate Guide Slug] ${g.slug}`);
    if (guideTitles.has(g.title)) errors.push(`[Duplicate Guide Title] ${g.title}`);
    guideSlugs.add(g.slug);
    guideTitles.add(g.title);
  }

  // 4. Verify docs/keyword-map.csv exists
  if (!fs.existsSync(path.join(ROOT, "docs/keyword-map.csv"))) {
    errors.push("[Missing docs/keyword-map.csv]");
  }

  if (errors.length > 0) {
    console.error("Content Validation FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
    process.exit(1);
  }
  console.log(
    `Content Validation PASSED: ${airports.length} airports, ${guides.length} guides, ${articles.length} articles, ${glossaryItems.length} glossary terms.`
  );
}

main();
