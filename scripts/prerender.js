// Runs after the two Vite builds (see "build" in package.json). Writes one HTML
// file per page, so search engines and link previews get real content and each
// page's own title, plus 404.html and sitemap.xml.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render, pages, notFound, canonicalUrl, structuredData, SITE_URL } =
  await import(pathToFileURL(path.join(ssrDir, "entry-server.js")));

const template = await readFile(path.join(dist, "index.html"), "utf8");

const escape = (s) =>
  s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function head({ title, description }, url) {
  const t = escape(title);
  const d = escape(description);
  const image = `${SITE_URL}/og-image.jpg`;
  const tags = [`<title>${t}</title>`, `<meta name="description" content="${d}" />`];
  if (!url) return [...tags, `<meta name="robots" content="noindex" />`];

  return [
    ...tags,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Rajesh Raman Bosak" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Rajesh Raman Bosak, Full Stack and Generative AI Engineer" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>`,
  ];
}

function fill(marker, html, value) {
  if (html.split(marker).length !== 2) {
    throw new Error(`index.html must contain ${marker} exactly once`);
  }
  return html.replace(marker, () => value);
}

async function write(file, route, meta, url) {
  const body = render(route);
  if (!body.includes("<main")) throw new Error(`${route} rendered no content`);
  let html = fill("<!--page-head-->", template, head(meta, url).join("\n    "));
  html = fill("<!--page-body-->", html, body);
  await writeFile(path.join(dist, file), html);
}

for (const [route, meta] of Object.entries(pages)) {
  // skills.html, not skills/index.html: GitHub Pages then serves /skills
  // directly instead of redirecting to /skills/.
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  await write(file, route, meta, canonicalUrl(route));
}
await write("404.html", "/404", notFound);

const urls = Object.keys(pages)
  .map((route) => `  <url><loc>${canonicalUrl(route)}</loc></url>`)
  .join("\n");
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${Object.keys(pages).length} pages, 404.html and sitemap.xml`);
