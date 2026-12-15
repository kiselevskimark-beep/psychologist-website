/* Copies the static site files into dist/ for deployment.
   Run: node tools/publish.js */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const dist = path.join(root, "dist");
const items = ["index.html", "robots.txt", "sitemap.xml", "assets", "content"];
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const item of items) {
  const src = path.join(root, item);
  if (!fs.existsSync(src)) continue;
  fs.cpSync(src, path.join(dist, item), { recursive: true });
}
console.log("dist/ updated:", fs.readdirSync(dist).join(", "));
