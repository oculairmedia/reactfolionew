import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BUILD_DIR = path.join(__dirname, "..", "build");
const SERVER_DIR = path.join(__dirname, "..", "build-server");
// Keep this list aligned with the static routes in `src/app/routes.tsx`.
const STATIC_ROUTES = [
  "/",
  "/portfolio",
  "/about",
  "/blog",
  ...JSON.parse(fs.readFileSync(new URL('../src/pages/blog/posts.generated.json', import.meta.url), 'utf8'))
    .map(post => `/blog/${post.slug}`),
  "/links",
  "/privacy",
  "/terms",
];

// Project pages render from the bundled JSON in src/content/projects, so they
// can be prerendered with full content and per-project head tags.
const PROJECT_ROUTES = fs
  .readdirSync(path.join(__dirname, "..", "src", "content", "projects"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => `/projects/${f.replace(/\.json$/, "")}`);

// Rendered by the catch-all route; written to build/404.html, which Vercel
// serves with a real 404 status for unknown paths.
const NOT_FOUND_ROUTE = "/404";

const ROUTES_TO_PRERENDER = [...STATIC_ROUTES, ...PROJECT_ROUTES, NOT_FOUND_ROUTE];

async function prerender() {
  const templatePath = path.join(BUILD_DIR, "index.html");
  if (!fs.existsSync(templatePath)) {
    console.error("Client build not found at", templatePath);
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, "utf-8");

  const jsDir = path.join(SERVER_DIR, "assets", "js");
  if (!fs.existsSync(jsDir)) {
    console.error("Server build not found at", jsDir);
    process.exit(1);
  }

  const entryFile = fs
    .readdirSync(jsDir)
    .find((f) => f.startsWith("entry-server") && f.endsWith(".js"));

  if (!entryFile) {
    console.error("No entry-server bundle found in", jsDir);
    process.exit(1);
  }

  const { render } = await import(path.join(jsDir, entryFile));

  console.log(`\nPrerendering ${ROUTES_TO_PRERENDER.length} route(s)...\n`);

  for (const url of ROUTES_TO_PRERENDER) {
    try {
      const { html, head } = await render(url);

      let page = template
        .replace("<!--app-html-->", html)
        // Record which route this markup belongs to. vercel.json rewrites
        // every unmatched URL (e.g. /projects/:slug) to /index.html, so the
        // browser can receive the home page's markup for a different route.
        // entry-client.tsx only hydrates when this matches the current path.
        .replace("<html lang", `<html data-prerendered="${url}" lang`);
      if (head) {
        page = page.replace("<!--head-tags-->", head);
      } else {
        page = page.replace("<!--head-tags-->", "");
      }

      if (url === NOT_FOUND_ROUTE) {
        fs.writeFileSync(path.join(BUILD_DIR, "404.html"), page);
      } else if (url === "/") {
        fs.writeFileSync(path.join(BUILD_DIR, "index.html"), page);
      } else {
        const dir = path.join(BUILD_DIR, url.slice(1));
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), page);
      }

      const htmlSize = Buffer.byteLength(html, "utf-8");
      console.log(
        `  ${url} — ${(htmlSize / 1024).toFixed(1)}KB of prerendered HTML`,
      );
    } catch (err) {
      throw new Error(`Failed to render ${url}`, { cause: err });
    }
  }

  // Sitemap is generated from the same route list so it can't drift from
  // what actually exists (the hand-written one listed /contact, which has no
  // route, and a stale project slug).
  const SITE = "https://www.emmanuelu.com";
  const urls = [...STATIC_ROUTES, ...PROJECT_ROUTES]
    .map((u) => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc></url>`)
    .join("\n");
  fs.writeFileSync(
    path.join(BUILD_DIR, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  console.log(`  sitemap.xml — ${STATIC_ROUTES.length + PROJECT_ROUTES.length} URLs`);

  console.log("\nPrerender complete.\n");
}

prerender().catch((err) => {
  console.error("Prerender script failed:", err);
  process.exit(1);
});
