/** Tells Bing and the other IndexNow search engines which pages changed. Run it after a deploy: node site/indexnow.mjs */
import fs from "node:fs";
import { SITE } from "./content.mjs";

const sitemap = fs.readFileSync(new URL("../docs/sitemap.xml", import.meta.url), "utf8");
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE.origin).host, key: SITE.indexNowKey, keyLocation: `${SITE.origin}/${SITE.indexNowKey}.txt`, urlList: [...sitemap.matchAll(/<loc>([^<]+)</g)].map((m) => m[1]) }) });
console.log(r.status, r.statusText); // 200 or 202 = accepted
