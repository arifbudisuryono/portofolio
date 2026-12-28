// Dijalankan setelah `vite build`: menulis HTML jadi untuk tiap halaman, 404.html dan sitemap.xml.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { render, pages, notFoundPage, SITE_URL } from "../dist-ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const build = (path, meta, noindex = false) => {
  const head = noindex
    ? '<meta name="robots" content="noindex" />'
    : `<link rel="canonical" href="${SITE_URL}${path}" />\n    <meta property="og:url" content="${SITE_URL}${path}" />`;
  return template
    .replaceAll("%TITLE%", () => esc(meta.title))
    .replaceAll("%DESCRIPTION%", () => esc(meta.description))
    .replace("<!--head-->", () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
};

for (const [path, meta] of Object.entries(pages)) {
  const dir = `dist${path === "/" ? "" : path}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/index.html`, build(path, meta));
}
writeFileSync("dist/404.html", build("/404", notFoundPage, true));

const urls = Object.keys(pages).map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n");
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${Object.keys(pages).length} pages, 404.html and sitemap.xml`);
