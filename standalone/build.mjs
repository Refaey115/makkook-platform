// Builds the self-contained standalone replica by embedding the 6 role assessment
// JSON files into the app template. Portable (works on any OS / Vercel build).
//   Local:  node standalone/build.mjs   -> standalone/makkook.html (double-click)
//   Vercel: same command                -> standalone/dist/index.html (static output)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url)); // .../standalone
const ROOT = path.resolve(HERE, "..");                     // repo root
const roles = ["admin", "business_development", "ai_engineer", "hr", "tech_lead", "cto"];

const content = {};
for (const r of roles) {
  content[r] = JSON.parse(fs.readFileSync(path.join(ROOT, "content/assessments", r + ".json"), "utf8"));
}

const tpl = fs.readFileSync(path.join(HERE, "app.template.html"), "utf8");
// Escape "<" so a stray "</script>" inside content can't terminate the inline script.
const json = JSON.stringify(content).split("<").join("\\u003c");

const marker = "/*__EMBED_CONTENT__*/ {}";
if (!tpl.includes(marker)) throw new Error("content marker not found in template");
const out = tpl.replace(marker, () => json); // function replacer avoids $-pattern issues

// Local convenience copy (double-click) + Vercel static output dir.
fs.writeFileSync(path.join(HERE, "makkook.html"), out);
const dist = path.join(HERE, "dist");
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.html"), out);

const counts = roles.map(r => r + ":" + content[r].sections.reduce((a, s) => a + s.items.length, 0) + "q");
console.log("built standalone replica (" + (out.length / 1024).toFixed(0) + " KB)");
console.log("  -> standalone/makkook.html  and  standalone/dist/index.html");
console.log("  roles:", counts.join("  "));
