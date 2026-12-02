import fs from "node:fs";
import path from "node:path";
import { SITE_DOMAIN } from "../src/data/airports.ts";

const ROOT = process.cwd();
const TARGET_DIR = process.argv.includes("--dist") ? path.join(ROOT, "dist") : ROOT;

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || entry.name === "dist" && TARGET_DIR === ROOT) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.isFile() && entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function main() {
  const files = walkHtml(TARGET_DIR);
  const errors: string[] = [];
  const titles = new Map<string, string>();
  const noindexUrls = new Set<string>();

  for (const file of files) {
    const rel = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf-8");

    // 1. Title check
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    if (!titleMatch || !titleMatch[1].trim()) {
      errors.push(`[Missing Title] ${rel}`);
    } else {
      const t = titleMatch[1].trim();
      if (titles.has(t)) {
        errors.push(`[Duplicate Title] "${t}" in ${rel} and ${titles.get(t)}`);
      } else {
        titles.set(t, rel);
      }
    }

    // 2. Description & Brand TDK Keywords check
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    if (!descMatch || !descMatch[1].trim()) {
      errors.push(`[Missing Description] ${rel}`);
    }
    if ((rel.startsWith("review/") || rel.startsWith("airport/")) && rel !== "review/index.html" && rel !== "airport/index.html") {
      const kwMatch = html.match(/<meta\s+name="keywords"\s+content="([^"]*)"/i);
      if (!kwMatch || !kwMatch[1].trim()) {
        errors.push(`[Missing Brand TDK Keywords] ${rel}`);
      }
    }

    // 3. Single H1 check
    const h1Matches = html.match(/<h1(\s[^>]*)?>[\s\S]*?<\/h1>/gi) || [];
    if (h1Matches.length !== 1) {
      errors.push(`[H1 Count = ${h1Matches.length}] ${rel}`);
    }

    // 4. Canonical check
    const canMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i);
    if (!canMatch) {
      errors.push(`[Missing Canonical] ${rel}`);
    } else {
      const can = canMatch[1];
      if (!can.startsWith(SITE_DOMAIN + "/") || can.includes("localhost")) {
        errors.push(`[Invalid Canonical] ${rel} -> ${can}`);
      }
    }

    // 5. Robots check
    const robMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    if (!robMatch) {
      errors.push(`[Missing Robots Meta] ${rel}`);
    } else if (robMatch[1].toLowerCase().includes("noindex")) {
      if (canMatch) noindexUrls.add(canMatch[1]);
    }

    if (rel === "404.html" && (!robMatch || !robMatch[1].includes("noindex"))) {
      errors.push(`[404 Not Noindex] 404.html must have noindex`);
    }

    // 6. Unreplaced variables
    if (/\{\{[^}]+\}\}/.test(html) || /\bNaN\b/.test(html)) {
      errors.push(`[Unreplaced Variable or NaN] ${rel}`);
    }

    // 7. JSON-LD Schema validation
    const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    for (const m of ldMatches) {
      try {
        JSON.parse(m[1]);
      } catch {
        errors.push(`[Invalid JSON-LD] ${rel}`);
      }
    }
  }

  // 8. Sitemap & robots.txt checks
  const sitemapIndexPath = path.join(TARGET_DIR, "sitemap-index.xml");
  const sitemapPath = path.join(TARGET_DIR, "sitemap.xml");
  const robotsPath = path.join(TARGET_DIR, "robots.txt");

  if (!fs.existsSync(sitemapIndexPath)) errors.push("[Missing sitemap-index.xml]");
  if (!fs.existsSync(sitemapPath)) errors.push("[Missing sitemap.xml]");
  if (!fs.existsSync(robotsPath)) {
    errors.push("[Missing robots.txt]");
  } else {
    const rb = fs.readFileSync(robotsPath, "utf-8");
    if (!rb.includes(`Sitemap: ${SITE_DOMAIN}/sitemap-index.xml`)) {
      errors.push("[Invalid robots.txt] Missing Sitemap declaration");
    }
  }

  if (fs.existsSync(sitemapPath)) {
    const sm = fs.readFileSync(sitemapPath, "utf-8");
    const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    if (locs.length === 0) errors.push("[Empty sitemap.xml]");
    for (const loc of locs) {
      if (!loc.startsWith(SITE_DOMAIN + "/")) errors.push(`[Invalid Sitemap URL] ${loc}`);
      if (loc.includes("404")) errors.push(`[404 in Sitemap] ${loc}`);
      if (noindexUrls.has(loc)) errors.push(`[Noindex URL in Sitemap] ${loc}`);
    }
  }

  if (errors.length > 0) {
    console.error("SEO Audit FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
    process.exit(1);
  }
  console.log(`SEO Audit PASSED: ${files.length} HTML pages checked, 0 errors.`);
}

main();
