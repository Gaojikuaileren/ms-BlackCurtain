/** Run after build.mjs. Fails on dead links, missing files, broken structured data and pages missing from the sitemap. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE } from "./content.mjs";

const OUT = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), "docs");
const files = new Set(fs.readdirSync(OUT, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => "/" + path.relative(OUT, path.join(e.parentPath, e.name)).replace(/\\/g, "/")));
const read = (f) => fs.readFileSync(path.join(OUT, f), "utf8");
const bad = [];
const pages = [...files].filter((f) => f.endsWith(".html"));
const ids = new Map(pages.map((f) => [f, new Set([...read(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));

for (const f of pages) {
  const h = read(f), say = (m) => bad.push(`${f}: ${m}`);
  const one = (re) => (h.match(re) || [])[1] || "";
  const title = one(/<title>([^<]*)</), desc = one(/<meta name="description" content="([^"]*)"/);
  if (!title || title.length > 75) say(`title has ${title.length} characters`);
  if (f !== "/404.html" && (desc.length < 70 || desc.length > 175)) say(`description has ${desc.length} characters`);
  if ((h.match(/<h1[ >]/g) || []).length !== 1) say("needs exactly one h1");
  for (const [, raw] of h.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) try { if (/undefined/.test(JSON.stringify(JSON.parse(raw)))) say("undefined in JSON-LD"); } catch { say("JSON-LD does not parse"); }
  for (const [, tag] of h.matchAll(/<img([^>]*)>/g)) if (!/\balt=/.test(tag)) say(`image without alt ${tag}`);
  for (const [, link] of h.matchAll(/(?:href|src)="(\/[^"]*|#[^"]*)"/g)) {
    const [p, hash] = link.split("#"), target = !p ? f : p.endsWith("/") ? p + "index.html" : p;
    if (!files.has(target)) say(`dead link ${link}`);
    else if (hash && !ids.get(target)?.has(hash)) say(`missing anchor ${link}`);
  }
  if (/\{\{|undefined<|\]\(\/|:::/.test(h)) say("unrendered markup");
}
for (const f of [...files].filter((f) => f.endsWith(".md") || f.includes("llms")))
  for (const [, link] of read(f).matchAll(/\]\((https:\/\/blackcurtain[^)#]*)/g)) {
    const p = link.slice(SITE.origin.length);
    if (!files.has(p.endsWith("/") ? p + "index.html" : p)) bad.push(`${f}: dead link ${link}`);
  }
const locs = [...read("/sitemap.xml").matchAll(/<loc>([^<]+)</g)].map((m) => m[1].slice(SITE.origin.length) + "index.html").sort();
if (locs.join() !== pages.filter((f) => f !== "/404.html").sort().join()) bad.push("sitemap and pages differ");
for (const f of ["/favicon.ico", "/favicon.svg", "/apple-touch-icon.png", "/icon-192.png", "/icon-512.png", "/og.png", "/robots.txt", "/llms.txt", "/llms-full.txt", "/_headers"]) if (!files.has(f)) bad.push(`missing ${f}`);

console.log(bad.length ? `${bad.length} problem(s):\n${bad.join("\n")}` : `${pages.length} pages, ${files.size} files: all checks passed`);
process.exit(bad.length ? 1 : 0);
