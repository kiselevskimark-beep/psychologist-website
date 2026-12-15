/* Optional: refreshes the search-engine snapshot inside index.html after editing content.
   Run:  node tools/build.js */
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.join(__dirname, "..");
const box = { window: {} }; box.window.window = box.window; vm.createContext(box);
for (const f of ["content/config.js", "content/en.js", "content/ru.js", "assets/js/render.js"])
  vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), box, { filename: f });
const { SITE_CONFIG: cfg, SITE_CONTENT: content, renderSite } = box.window;
const t = content.en, out = renderSite(t, cfg, "en");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const url = cfg.siteUrl.replace(/\/$/, "");
const abs = p => /^https?:/.test(p) ? p : url + "/" + p;
const seo = url ? `
<link rel="canonical" href="${url}/">
<meta property="og:url" content="${url}/">${cfg.photos.hero ? `\n<meta property="og:image" content="${esc(abs(cfg.photos.hero))}">` : ""}` : "";
fs.writeFileSync(path.join(root, "index.html"), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.meta.title)}</title>
<meta name="description" content="${esc(t.meta.description)}">
<meta name="theme-color" content="#f4eee5">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(t.meta.title)}">
<meta property="og:description" content="${esc(t.meta.description)}">${seo}
<link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/literata-latin-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
</head>
<body>
<header id="header">${out.header}</header>
<main id="main">${out.main}</main>
<footer id="footer">${out.footer}</footer>
<div id="dialogs">${out.dialogs}</div>
<script src="content/config.js"></script>
<script src="content/en.js"></script>
<script src="content/ru.js"></script>
<script src="assets/js/render.js"></script>
<script src="assets/js/app.js"></script>
</body>
</html>
`);
fs.writeFileSync(path.join(root, "robots.txt"), "User-agent: *\nAllow: /\n" + (url ? `Sitemap: ${url}/sitemap.xml\n` : ""));
if (url) fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>\n`);
// Add a version to CSS/JS/content links so phones do not keep showing an old copy.
const crypto = require("crypto"), page = path.join(root, "index.html");
fs.writeFileSync(page, fs.readFileSync(page, "utf8").replace(/(href|src)="((?:assets\/(?:css|js)|content)\/[^"?]+)"/g, (all, attr, file) =>
  `${attr}="${file}?v=${crypto.createHash("md5").update(fs.readFileSync(path.join(root, file))).digest("hex").slice(0, 8)}"`));
console.log("index.html updated");
