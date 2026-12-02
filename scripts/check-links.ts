import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIR = process.argv.includes("--dist") ? path.join(ROOT, "dist") : ROOT;

function walkHtml(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git" || (entry.name === "dist" && TARGET_DIR === ROOT)) {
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
  const graph = new Map<string, Set<string>>();
  const htmlIds = new Map<string, Set<string>>();

  for (const file of files) {
    const rel = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    const html = fs.readFileSync(file, "utf-8");
    const ids = new Set<string>();
    for (const m of html.matchAll(/\sid="([^"]+)"/g)) {
      ids.add(m[1]);
    }
    htmlIds.set(rel, ids);
  }

  for (const file of files) {
    const rel = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    const dir = path.dirname(file);
    const html = fs.readFileSync(file, "utf-8");
    const neighbors = new Set<string>();

    // Check href on <a> and <link rel="stylesheet|icon"> and src on <script>, <img>
    const attrRegex = /<(?:a|link|script|img)\b[^>]*?\s(?:href|src)="([^"]*)"[^>]*>/gi;
    for (const m of html.matchAll(attrRegex)) {
      const fullTag = m[0];
      const val = m[1].trim();
      if (!val || val.startsWith("http://") || val.startsWith("https://") || val.startsWith("mailto:") || val.startsWith("tel:")) {
        continue;
      }
      // Allow canonical/og metadata only on https:// (already skipped above).
      // Strictly forbid root-absolute paths starting with "/"
      if (val.startsWith("/")) {
        errors.push(`[Forbidden Root-Absolute Path] ${rel} -> ${val} in ${fullTag.slice(0, 80)}`);
        continue;
      }

      if (val.startsWith("#")) {
        const frag = val.slice(1);
        if (frag && !htmlIds.get(rel)?.has(frag)) {
          errors.push(`[Broken Fragment] ${rel} -> ${val}`);
        }
        continue;
      }

      const [filePart, frag] = val.split("#");
      const resolved = path.resolve(dir, filePart);
      if (!fs.existsSync(resolved)) {
        errors.push(`[Broken Relative Link] ${rel} -> ${val}`);
        continue;
      }
      if (fs.statSync(resolved).isDirectory()) {
        errors.push(`[Directory Link Not File] ${rel} -> ${val} (must end in index.html for file:// support)`);
        continue;
      }

      const targetRel = path.relative(TARGET_DIR, resolved).replace(/\\/g, "/");
      if (targetRel.endsWith(".html")) {
        neighbors.add(targetRel);
        if (frag && !htmlIds.get(targetRel)?.has(frag)) {
          errors.push(`[Broken Target Fragment] ${rel} -> ${val}`);
        }
      }
    }
    graph.set(rel, neighbors);
  }

  // BFS from index.html to detect orphan pages (excluding 404.html)
  const visited = new Set<string>(["index.html"]);
  const queue = ["index.html"];
  while (queue.length > 0) {
    const cur = queue.shift()!;
    for (const nxt of graph.get(cur) || []) {
      if (!visited.has(nxt)) {
        visited.add(nxt);
        queue.push(nxt);
      }
    }
  }

  for (const file of files) {
    const rel = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
    if (rel === "404.html") continue;
    if (!visited.has(rel)) {
      errors.push(`[Orphan Page] ${rel} is not reachable from index.html`);
    }
  }

  if (errors.length > 0) {
    console.error("Link Check FAILED:\n" + errors.map((e) => " - " + e).join("\n"));
    process.exit(1);
  }
  console.log(`Link Check PASSED: ${files.length} HTML pages verified, 0 broken/root-absolute/orphan links.`);
}

main();
