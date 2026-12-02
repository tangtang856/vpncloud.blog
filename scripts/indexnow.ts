import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { SITE_DOMAIN } from "../src/data/airports.ts";

const ROOT = process.cwd();
const DEFAULT_KEY = "a7f3c9d1e4b842f09c6a1d8e3f5b7024";
const HOST = "vpncloud.blog";
const ENDPOINT = "https://api.indexnow.org/indexnow";

function parseArgs() {
  const args = process.argv.slice(2);
  const opts: {
    url?: string;
    urls?: string[];
    file?: string;
    changed?: boolean;
    checkKey?: boolean;
    dryRun?: boolean;
  } = {};

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--url" && args[i + 1]) opts.url = args[++i];
    else if (a === "--urls" && args[i + 1]) opts.urls = args[++i].split(",").map((s: string) => s.trim()).filter(Boolean);
    else if (a === "--file" && args[i + 1]) opts.file = args[++i];
    else if (a === "--changed") opts.changed = true;
    else if (a === "--check-key") opts.checkKey = true;
    else if (a === "--dry-run") opts.dryRun = true;
  }
  return opts;
}

function getKey(): string {
  return process.env.INDEXNOW_KEY || DEFAULT_KEY;
}

function verifyLocalKeyFile(key: string): boolean {
  const keyFile = path.join(ROOT, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.error(`[IndexNow] Missing key file: ${keyFile}`);
    return false;
  }
  const content = fs.readFileSync(keyFile, "utf-8").trim();
  if (content !== key) {
    console.error(`[IndexNow] Key file mismatch: expected ${key}, got ${content}`);
    return false;
  }
  console.log(`[IndexNow] Local key file verified: ${key}.txt`);
  return true;
}

function htmlPathToUrl(relHtmlPath: string): string | null {
  const norm = relHtmlPath.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!norm.endsWith(".html") || norm === "404.html" || norm.startsWith("dist/")) return null;
  if (norm === "index.html") return `${SITE_DOMAIN}/`;
  if (norm.endsWith("/index.html")) {
    return `${SITE_DOMAIN}/${norm.slice(0, -"index.html".length)}`;
  }
  return `${SITE_DOMAIN}/${norm}`;
}

function getChangedUrls(): string[] {
  const urls = new Set<string>();
  try {
    const statusOut = execSync("git status --porcelain", { encoding: "utf-8" });
    for (const line of statusOut.split(/\r?\n/)) {
      if (!line.trim()) continue;
      const file = line.slice(3).trim().replace(/^"|"$/g, "");
      const u = htmlPathToUrl(file);
      if (u) urls.add(u);
    }
  } catch {
    // ignore
  }
  try {
    const diffOut = execSync("git diff --name-only HEAD~1 HEAD", { encoding: "utf-8" });
    for (const file of diffOut.split(/\r?\n/)) {
      const u = htmlPathToUrl(file.trim());
      if (u) urls.add(u);
    }
  } catch {
    // initial commit or no HEAD~1
  }
  return [...urls];
}

async function submitWithRetry(key: string, urlList: string[], dryRun: boolean) {
  const payload = {
    host: HOST,
    key,
    keyLocation: `${SITE_DOMAIN}/${key}.txt`,
    urlList
  };

  if (dryRun) {
    console.log("[IndexNow DRY RUN] Payload:\n" + JSON.stringify(payload, null, 2));
    return;
  }

  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      console.log(`[IndexNow] Attempt ${attempt}: HTTP ${res.status} ${res.statusText} ${text ? "| " + text : ""}`);
      if (res.ok) {
        console.log("[IndexNow] Note: HTTP 200/202 only confirms receipt by IndexNow, NOT guaranteed Bing indexing.");
        return;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        process.exitCode = 1;
        return;
      }
    } catch (err) {
      console.error(`[IndexNow] Attempt ${attempt} network error:`, err);
    }
    if (attempt < maxAttempts) {
      const delayMs = 1000 * Math.pow(2, attempt - 1);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  process.exitCode = 1;
}

async function main() {
  const opts = parseArgs();
  const key = getKey();

  if (!verifyLocalKeyFile(key)) {
    process.exit(1);
  }

  if (opts.checkKey && !opts.url && !opts.urls && !opts.file && !opts.changed) {
    console.log(`[IndexNow] Key check passed. Live remote check URL: ${SITE_DOMAIN}/${key}.txt`);
    return;
  }

  let targets: string[] = [];
  if (opts.url) targets.push(opts.url);
  if (opts.urls) targets.push(...opts.urls);
  if (opts.file) {
    const raw = fs.readFileSync(path.resolve(ROOT, opts.file), "utf-8");
    targets.push(...raw.split(/\r?\n/).map((s: string) => s.trim()).filter(Boolean));
  }
  if (opts.changed) {
    targets.push(...getChangedUrls());
  }

  targets = [...new Set(targets)].filter((u) => u.startsWith(SITE_DOMAIN + "/"));

  if (targets.length === 0) {
    console.log("Usage:\n  npm run indexnow -- --check-key\n  npm run indexnow -- --url https://vpncloud.blog/recommend/budget/\n  npm run indexnow -- --urls url1,url2\n  npm run indexnow -- --file changed-urls.txt\n  npm run indexnow -- --changed [--dry-run]\n\nPolicy: Never blindly submit all site URLs on every build.");
    return;
  }

  // Batch in chunks of 10000 per IndexNow spec
  for (let i = 0; i < targets.length; i += 10000) {
    await submitWithRetry(key, targets.slice(i, i + 10000), Boolean(opts.dryRun));
  }
}

main();
