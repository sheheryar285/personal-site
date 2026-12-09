// After `vite build`: give every project page its own index.html so direct links
// (e.g. /projects/nutrinest/) return 200 on GitHub Pages instead of the 404 fallback.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const source = readFileSync("src/data/projects.ts", "utf8");
const slugs = [...source.matchAll(/^\s{4}slug: "([^"]+)"/gm)].map((m) => m[1]);
for (const slug of slugs) {
  mkdirSync(`dist/projects/${slug}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/projects/${slug}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log(`Wrote index.html for ${slugs.length} project pages, plus 404.html`);
