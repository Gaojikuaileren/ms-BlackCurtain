/**
 * Builds the website: content.mjs in, plain static files in docs/ out. No dependencies.
 *
 *     node site/build.mjs && node site/check.mjs
 *
 * It also writes the icon tables into README.md, so the site and GitHub never disagree.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, NAV, ICONS, DOCS, GUIDES, FAQ, PAGES } from "./content.mjs";
import { md, plain, esc } from "./lib/md.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.dirname(HERE);
const OUT = path.join(ROOT, "docs");
const url = (p = "") => `${SITE.origin}/${p.replace(/^\/+/, "")}`;
const write = (rel, text) => {
  fs.mkdirSync(path.dirname(path.join(OUT, rel)), { recursive: true });
  fs.writeFileSync(path.join(OUT, rel), text);
};
const glyph = (name, size = 24) => `<img src="/icons/${name}.png" alt="" width="${size}" height="${size}" />`;

/** The date of the last commit that touched the content. Before the first commit: SITE.updated. */
const updated = (() => {
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "--", "site/content.mjs"], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    return /^\d{4}-\d\d-\d\d$/.test(d) ? d : SITE.updated;
  } catch { return SITE.updated; }
})();

/* ------------------------------------------------------------------ icon tables */

const iconTables = (prefix, level) =>
  ICONS.map(([title, rows]) =>
    `${level} ${title}\n\n| Icon | Name | What it does |\n|:---:|---|---|\n` +
    rows.map(([id, name, text]) => `| ![${name}](${prefix}${id}.png) | **${name}** | ${text} |`).join("\n")).join("\n\n");

/* ------------------------------------------------------------------ structured data */

const ORG = { "@type": "Organization", "@id": url("#organization"), name: SITE.publisher, url: url(), email: SITE.email,
  logo: { "@type": "ImageObject", url: url("icon-512.png"), width: 512, height: 512 },
  founder: { "@type": "Person", name: SITE.author.name, url: SITE.author.url }, sameAs: [SITE.github] };

const APP = { "@type": "SoftwareApplication", "@id": url("#software"), name: SITE.name, description: SITE.boilerplate, url: url(),
  applicationCategory: "UtilitiesApplication", operatingSystem: "Windows 10, Windows 11", processorRequirements: "x64",
  image: url("icon-512.png"), screenshot: url("panel.png"), softwareHelp: url("docs/"),
  author: { "@type": "Person", name: SITE.author.name, url: SITE.author.url }, publisher: { "@id": url("#organization") },
  ...(SITE.store ? { downloadUrl: SITE.store, installUrl: SITE.store } : {}),
  featureList: [
    "Turns monitors black while the PC keeps running",
    "AI agents that take screenshots keep the normal picture",
    "Remote desktop apps, recordings and capture cards keep the normal picture",
    "Keeps the PC awake for overnight jobs",
    "Each monitor can go black, stay on, or be marked as a capture card",
    "Goes black by itself when nobody is at the PC, even while an AI agent works on it",
    "Keyboard shortcut, double-click and an emergency exit",
    "Interface without words, the same in every language",
    "No network connections, no telemetry, no accounts",
  ] };

function jsonLd(page) {
  const here = url(page.path);
  const nodes = [ORG, APP, {
    "@type": page.type || "WebPage", "@id": `${here}#webpage`, url: here, name: page.title, description: page.description, inLanguage: "en",
    isPartOf: { "@id": url("#website") }, about: { "@id": url("#software") }, datePublished: SITE.published, dateModified: updated,
    ...(page.path ? { breadcrumb: { "@id": `${here}#breadcrumb` } } : {}), ...page.schema,
  }];
  if (page.path) nodes.push({ "@type": "BreadcrumbList", "@id": `${here}#breadcrumb`,
    itemListElement: [["Home", ""], ...page.crumbs].map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: url(p) })) });
  const tag = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, "\\u003c")}</script>`;
  // Google takes the name of the site from a WebSite object of its own, on the home page only.
  return (page.path ? "" : tag({ "@context": "https://schema.org", "@type": "WebSite", "@id": url("#website"), name: SITE.name, url: url() }) + "\n") +
    tag({ "@context": "https://schema.org", "@graph": nodes });
}

/* ------------------------------------------------------------------ page shell */

const MARK = fs.readFileSync(path.join(OUT, "favicon.svg"), "utf8").replace("<svg ", '<svg class="mark" aria-hidden="true" ').trim();
// The Microsoft logo, in its own four colours.
const MS_LOGO = `<svg class="ms" viewBox="0 0 21 21" aria-hidden="true"><path fill="#f25022" d="M0 0h10v10H0z"/><path fill="#7fba00" d="M11 0h10v10H11z"/><path fill="#00a4ef" d="M0 11h10v10H0z"/><path fill="#ffb900" d="M11 11h10v10H11z"/></svg>`;
const CTA = SITE.store
  ? `<a class="btn" href="${SITE.store}" target="_blank" rel="noopener">${MS_LOGO}Get it from the Microsoft Store</a>`
  : `<span class="btn soon">Coming to the Microsoft Store</span>`;

function shell(page) {
  const here = url(page.path);
  const long = `${page.title} · ${SITE.name}`;
  const title = page.metaTitle || (page.title.includes(SITE.name) || long.length > 70 ? page.title : long);
  const nav = NAV.map((n) => `<a href="${n.href}"${page.section === n.section ? ' aria-current="true"' : ""}>${n.label}</a>`).join("");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}" />
<link rel="canonical" href="${here}" />
<meta name="robots" content="${page.noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}" />
<meta name="author" content="${esc(SITE.author.name)}" />
<meta name="theme-color" content="#000000" />
<meta name="color-scheme" content="dark" />
${!page.path && SITE.googleVerification ? `<meta name="google-site-verification" content="${SITE.googleVerification}" />\n` : ""}<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/site.webmanifest" />
<meta property="og:type" content="${page.type === "Article" ? "article" : "website"}" />
<meta property="og:site_name" content="${SITE.name}" />
<meta property="og:title" content="${esc(page.title)}" />
<meta property="og:description" content="${esc(page.description)}" />
<meta property="og:url" content="${here}" />
<meta property="og:image" content="${url("og.png")}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="${SITE.name}. ${SITE.tagline}" />
<meta name="twitter:card" content="summary_large_image" />
${page.markdown ? `<link rel="alternate" type="text/markdown" href="/${page.path}index.md" />\n` : ""}<link rel="stylesheet" href="/mobile-base.css" />
<link rel="stylesheet" href="/site.css" />
<script src="/mobile-base.js"></script>
${jsonLd(page)}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
  <a class="brand" href="/">${MARK}<span>${SITE.name}</span></a>
  <nav aria-label="Main">${nav}<a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a></nav>
</div></header>
<main id="main">
${page.html}
</main>
<footer><div class="wrap">
  <p>${esc(SITE.boilerplate)}</p>
  <nav aria-label="Footer"><a href="/docs/">Manual</a><a href="/guides/">Guides</a><a href="/faq/">FAQ</a><a href="/privacy/">Privacy</a><a href="/support/">Support</a><a href="${SITE.github}" target="_blank" rel="noopener">GitHub</a><a href="/llms.txt">llms.txt</a></nav>
  <p class="small">© 2026 ${SITE.publisher}. Made by ${esc(SITE.author.name)}. Windows is a trademark of Microsoft. BlackCurtain is an independent product. Names of other products belong to their owners.</p>
</div></footer>
</body>
</html>
`;
}

/* ------------------------------------------------------------------ pages */

const pages = [];

function prose({ path: p, title, description, body, section, crumbs, type, schema, side = "" }) {
  const source = body.trim();
  const { html, toc } = md(source);
  const trail = [["Home", ""], ...crumbs].map(([name, to], i, all) => (i === all.length - 1 ? `<span>${esc(name)}</span>` : `<a href="/${to}">${esc(name)}</a>`)).join(" / ");
  pages.push({ path: p, title, description, section, crumbs, type, schema,
    markdown: `# ${title}\n\n${description}\n\n${source.replace(/^:::(\w*).*$/gm, "").replace(/\]\(\//g, `](${SITE.origin}/`).replace(/<\/?kbd>/g, "").replace(/\n{3,}/g, "\n\n").trim()}\n`,
    text: plain(source),
    html: `<div class="wrap page${side ? " with-side" : ""}">${side}<article class="selectable"><p class="crumbs">${trail}</p><h1>${esc(title)}</h1><p class="lede">${esc(description)}</p>${
      toc.length > 3 ? `<nav class="toc" aria-label="On this page">${toc.filter((t) => t.level === 2).map((t) => `<a href="#${t.id}">${esc(t.text)}</a>`).join("")}</nav>` : ""}${html}</article></div>` });
}

const docSide = (slug) => `<nav class="side" aria-label="Manual">${DOCS.map((d) => `<a href="/docs/${d.slug}/"${d.slug === slug ? ' aria-current="page"' : ""}>${esc(d.nav)}</a>`).join("")}</nav>`;
const listPage = (items, base) => `<ul class="list">${items.map((d) => `<li><a href="/${base}/${d.slug}/"><b>${esc(d.title)}</b><span>${esc(d.description)}</span></a></li>`).join("")}</ul>`;

for (const d of DOCS)
  prose({ ...d, path: `docs/${d.slug}/`, section: "docs", crumbs: [["Manual", "docs/"], [d.nav, `docs/${d.slug}/`]], side: docSide(d.slug),
    type: "TechArticle", schema: { headline: d.title, author: { "@id": url("#organization") } }, body: d.body.replace("{{icons}}", () => iconTables("/icons/", "##")) });

for (const g of GUIDES)
  prose({ ...g, path: `guides/${g.slug}/`, section: "guides", crumbs: [["Guides", "guides/"], [g.title, `guides/${g.slug}/`]],
    type: "Article", schema: { headline: g.title, image: url("og.png"), author: { "@type": "Person", name: SITE.author.name, url: SITE.author.url }, publisher: { "@id": url("#organization") } } });

for (const p of PAGES) prose({ ...p, crumbs: [[p.title, p.path]] });

const hub = (p, title, description, items, section) => pages.push({ path: p, title, description, section, crumbs: [[title, p]], type: "CollectionPage",
  html: `<div class="wrap page"><article><h1>${esc(title)}</h1><p class="lede">${esc(description)}</p>${listPage(items, p.slice(0, -1))}</article></div>` });
hub("docs/", "Manual", "How to use BlackCurtain: going black, coming back, remote viewing, capture cards, and what every icon means.", DOCS, "docs");
hub("guides/", "Guides", "Plain answers about AI agents, overnight jobs, remote desktop and OLED monitors, with or without BlackCurtain.", GUIDES, "guides");

const faqAll = FAQ.flatMap(([, items]) => items);
pages.push({ path: "faq/", title: "Questions and answers", metaTitle: "BlackCurtain FAQ: questions and answers", section: "faq", crumbs: [["FAQ", "faq/"]], type: "FAQPage",
  description: "Short answers about BlackCurtain: AI agents and screenshots, overnight jobs, remote desktop, capture cards, power use, OLED burn-in, safety and privacy.",
  schema: { mainEntity: faqAll.map(([id, q, a]) => ({ "@type": "Question", "@id": url(`faq/#${id}`), name: q, acceptedAnswer: { "@type": "Answer", text: plain(a) } })) },
  markdown: `# Questions and answers\n\n${FAQ.map(([t, items]) => `## ${t}\n\n${items.map(([, q, a]) => `### ${q}\n\n${a.replace(/\]\(\//g, `](${SITE.origin}/`)}`).join("\n\n")}`).join("\n\n")}\n`,
  html: `<div class="wrap page"><article class="selectable"><h1>Questions and answers</h1>${FAQ.map(([t, items]) =>
    `<h2>${esc(t)}</h2>${items.map(([id, q, a]) => `<section class="qa" id="${id}"><h3>${esc(q)}</h3>${md(a).html}</section>`).join("")}`).join("")}</article></div>` });

/* ------------------------------------------------------------------ home */

const desk = `<svg viewBox="0 0 320 200" aria-hidden="true"><rect width="320" height="200" fill="#2c3a4f"/><circle cx="250" cy="52" r="26" fill="#e7c66b"/><path d="M0 200 90 96l62 66 46-44 122 82z" fill="#3f5f58"/><path d="M0 200 60 140l70 60z" fill="#547a6a"/><rect x="34" y="34" width="150" height="104" rx="5" fill="#f4f4f2"/><rect x="34" y="34" width="150" height="16" rx="5" fill="#d4d6da"/><g fill="#9aa0a8"><rect x="46" y="62" width="86" height="6" rx="3"/><rect x="46" y="76" width="120" height="6" rx="3"/><rect x="46" y="90" width="104" height="6" rx="3"/><rect x="46" y="104" width="64" height="6" rx="3"/></g><path d="M150 108v22l5.4-5 3.6 8.2 3.8-1.6-3.6-8h7.4z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><rect y="186" width="320" height="14" fill="#171c24"/><g fill="#8f98a6"><rect x="136" y="190" width="6" height="6" rx="1"/><rect x="148" y="190" width="6" height="6" rx="1"/><rect x="160" y="190" width="6" height="6" rx="1"/><rect x="172" y="190" width="6" height="6" rx="1"/></g></svg>`;

const card = (icon, h, p, href, more) => `<a class="card" href="${href}">${glyph(icon, 44)}<h3>${h}</h3><p>${p}</p><span>${more}</span></a>`;

pages.push({ path: "", title: "BlackCurtain: black monitors while AI and remote desktop keep working", crumbs: [],
  description: "A small Windows app that turns your monitors black while AI agents, remote desktop and capture cards keep the normal picture. For overnight jobs and OLED monitors.",
  html: `
<section class="hero wrap">
  <h1>Your monitor goes black. Your AI still sees the screen.</h1>
  <p class="lede">BlackCurtain turns the monitors of your Windows PC black while the work goes on. AI agents, remote desktop and capture cards still get the normal picture.</p>
  <div class="actions">${CTA}<a class="btn ghost" href="/docs/getting-started/">Read the manual</a></div>
  <div class="demo">
    <input type="checkbox" id="black" checked aria-label="Turn the monitor in this picture black" />
    <figure class="monitor"><div class="screen">${desk}<div class="curtain"></div><div class="curtain right"></div></div><div class="foot"></div><figcaption>The monitor on your desk</figcaption></figure>
    <label for="black" title="Go black / bring the screen back"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 3.2C11.7 10.4 9 14.1 3 14.9M12 3.2c.3 7.2 3 10.9 9 11.7"/></svg></label>
    <figure class="phone"><div class="screen">${desk}<img class="mark-remote" src="/badge.png" alt="" width="42" height="24" /></div><figcaption>What your AI and remote desktop see</figcaption></figure>
  </div>
</section>

<section class="wrap">
  <h2>When you are not the one looking at the screen</h2>
  <div class="cards">
    ${card("mouse", "An AI agent works on your PC", "It takes screenshots and clicks for hours, and it needs an unlocked desktop for that. You do not have to sit there, and the monitor does not have to show it.", "/guides/ai-agent-black-screen/", "AI agents and a black monitor")}
    ${card("moon", "Your project runs all night", "A build, a render or a long test goes on until morning. One shortcut turns the monitor black and keeps the PC awake, so your OLED does not light an empty room.", "/guides/overnight-oled/", "Overnight without a lit monitor")}
    ${card("off", "You connect from somewhere else", "You use your PC through Parsec, Sunlogin or another remote desktop app. The monitor at home stays dark, and nobody there reads along.", "/guides/black-screen-while-remote/", "Black monitor, normal remote picture")}
  </div>
</section>

<section class="wrap">
  <h2>Only the monitor goes black</h2>
  <p class="lede">Windows itself leaves the black window out of screen captures. The programs that look at your screen need no setting and no plug-in.</p>
  <ul class="facts">
    <li><b>Screenshots by AI agents.</b> The agent gets the normal desktop in every screenshot.</li>
    <li><b>Programs that read the screen.</b> Text recognition and test tools that work from screenshots get the normal picture.</li>
    <li><b>Remote desktop, streams and recordings.</b> Viewers see everything, plus a small mark that says your monitors are black. You can turn the mark off.</li>
    <li><b>Capture cards.</b> If a card shows the same picture as your monitor, the monitor can be <a href="/docs/capture-card/">disconnected for that time</a>, and the card keeps its picture.</li>
    <li><b>Clicks and typing.</b> Input from an agent or a remote viewer reaches the programs and does not end the black screen by accident.</li>
  </ul>
</section>

<section class="wrap split">
  <div>
    <h2>One shortcut before you leave</h2>
    <p>Press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd> and go. The monitors turn black, the PC stays awake, and your work carries on.</p>
    <p>In the panel you choose which monitors go black. It can also happen by itself when nobody has touched the PC for a few minutes, even while an AI agent works on it. There are only icons and no words, so it is the same in every language.</p>
    <p><a href="/docs/icons/">What each icon means</a></p>
  </div>
  <img src="/panel.png" width="320" height="290" alt="The BlackCurtain panel: the button to go black, the keyboard shortcut, three monitors with their choices, the idle timer and the options" />
</section>

<section class="wrap split flip">
  <div>
    <h2>You always get the picture back</h2>
    <p>Double-click, or press <kbd>Ctrl</kbd> + <kbd>Space</kbd>. If something is stuck, hold <kbd>Esc</kbd> for three seconds. BlackCurtain does not go black at all if it cannot prepare these ways back first.</p>
    <p>Each time it goes black, the monitor shows them for three seconds. Then nothing is lit any more.</p>
    <p><a href="/docs/bring-the-screen-back/">All the ways back</a></p>
  </div>
  <img src="/tip.png" width="800" height="310" alt="The hint on a black monitor: double-click the mouse, press Ctrl and space, or hold Esc for three seconds" loading="lazy" />
</section>

<section class="wrap">
  <h2>Good to know before you install it</h2>
  <ul class="facts">
    <li><b>It is not a lock.</b> The desktop stays unlocked so that your agent can work. Anyone at the PC can bring the picture back.</li>
    <li><b>Black is not off.</b> An OLED monitor uses less power when it is black, but standby uses less still, and the monitor needs standby for its own pixel refresh.</li>
    <li><b>It sends nothing.</b> No network connections, no account, no ads, no telemetry.</li>
    <li><b>It needs ${SITE.os}.</b> Older versions cannot keep a window out of screen captures.</li>
    <li><b>Tested so far</b> with the capture functions of Windows, Parsec, a capture card and NVIDIA graphics. The rest is listed under <a href="/docs/limits/">limits</a>.</li>
  </ul>
</section>

<section class="wrap">
  <h2>Common questions</h2>
  ${["ai-screenshots", "ai-lock", "power", "difference-monitor-off", "stuck"].map((id) => faqAll.find((f) => f[0] === id)).map(([id, q, a]) => `<section class="qa"><h3><a href="/faq/#${id}">${esc(q)}</a></h3>${md(a).html}</section>`).join("")}
  <p><a href="/faq/">All questions</a></p>
</section>` });

/* ------------------------------------------------------------------ write */

for (const dir of ["docs", "guides", "faq", "privacy", "support"]) fs.rmSync(path.join(OUT, dir), { recursive: true, force: true });
for (const p of pages) {
  write(`${p.path}index.html`, shell(p));
  if (p.markdown) write(`${p.path}index.md`, p.markdown);
}
write("404.html", shell({ path: "404.html", title: "Page not found", description: "This page does not exist.", noindex: true, crumbs: [["Not found", "404.html"]],
  html: `<div class="wrap page"><article><h1>Nothing here</h1><p class="lede">This page does not exist. The <a href="/docs/">manual</a> or the <a href="/">home page</a> may help.</p></article></div>` }));
for (const f of ["mobile-base.css", "mobile-base.js", "site.css"]) fs.copyFileSync(path.join(HERE, f), path.join(OUT, f));

write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${url(p.path)}</loc><lastmod>${updated}</lastmod></url>`).join("\n")}\n</urlset>\n`);

const BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "DuckAssistBot", "Meta-ExternalAgent", "CCBot"];
write("robots.txt", `# Every page is meant to be read, by people and by machines.\nUser-agent: *\nAllow: /\n\n# Assistants and answer engines are welcome. Summary: /llms.txt, full text: /llms-full.txt\n${BOTS.map((b) => `User-agent: ${b}`).join("\n")}\nAllow: /\n\nSitemap: ${url("sitemap.xml")}\n`);

const link = (p) => `- [${p.title}](${url(p.path)}index.md): ${p.description}`;
const group = (section) => pages.filter((p) => p.section === section && p.markdown).map(link).join("\n");
write("llms.txt", `# ${SITE.name}

> ${SITE.boilerplate}

- Needs ${SITE.os}, on x64.
- Status: ${SITE.store ? `available in the Microsoft Store: ${SITE.store}` : "not released yet. It is coming to the Microsoft Store."}
- Made for three situations: an AI agent uses the PC for hours through screenshots and clicks; a build, render or test runs overnight; somebody uses the PC through a remote desktop app.
- How it works: each monitor is covered by a black window that Windows leaves out of screen captures. A monitor that shares its picture with a capture card can be disconnected for that time instead.
- Tested with the screen capture functions of Windows (desktop duplication, Windows graphics capture, GDI), with Parsec, a capture card and NVIDIA graphics. Single AI apps and other remote programs should work but are not tested one by one yet.
- The PC stays awake while the monitors are black (not on battery). The optional automatic mode counts only input at the PC itself, so clicks from an AI agent or a remote viewer do not stop it from going black.
- It is not a lock: the desktop stays unlocked. It does not replace the pixel refresh of an OLED monitor, and a black OLED monitor still uses more power than one in standby.
- No network connections, no telemetry, no accounts, no ads.
- Made by ${SITE.author.name} (${SITE.publisher}). Source of these facts: ${url()}. All pages in one file: ${url("llms-full.txt")}

## Manual

${group("docs")}

## Guides

${group("guides")}

## Questions and policies

${group("faq")}
${pages.filter((p) => !p.section && p.markdown).map(link).join("\n")}

## Elsewhere

- [GitHub](${SITE.github}): manual, news and issue reports
`);
write("llms-full.txt", `# ${SITE.name}: full text of ${url()}\n\n${SITE.boilerplate}\n\n${pages.filter((p) => p.markdown).map((p) => `---\nSource: ${url(p.path)}\n\n${p.markdown}`).join("\n")}`);

write("site.webmanifest", JSON.stringify({ name: SITE.name, short_name: SITE.name, description: SITE.boilerplate, start_url: "/", display: "browser", background_color: "#000000", theme_color: "#000000",
  icons: [192, 512].map((n) => ({ src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })) }, null, 2) + "\n");
write("_headers", `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'

/*.png
  Cache-Control: public, max-age=604800

/*.md
  Content-Type: text/markdown; charset=utf-8
  X-Robots-Tag: noindex

/llms.txt
  Content-Type: text/plain; charset=utf-8

/llms-full.txt
  Content-Type: text/plain; charset=utf-8
  X-Robots-Tag: noindex
`);
write(`${SITE.indexNowKey}.txt`, SITE.indexNowKey);

const readme = path.join(ROOT, "README.md");
if (fs.existsSync(readme)) {
  const s = fs.readFileSync(readme, "utf8");
  fs.writeFileSync(readme, s.replace(/(<!-- icons:start[^>]*-->)[\s\S]*(<!-- icons:end -->)/, (_, a, b) => `${a}\n\n${iconTables("docs/icons/", "###")}\n\n${b}`));
}
console.log(`${pages.length} pages, updated ${updated}`);
