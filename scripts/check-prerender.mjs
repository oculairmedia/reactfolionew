import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const buildDir = path.join(__dirname, "..", "build");
const routes = [
  "/",
  "/portfolio",
  "/about",
  "/blog",
  ...JSON.parse(fs.readFileSync(new URL('../src/pages/blog/posts.generated.json', import.meta.url), 'utf8'))
    .map(post => `/blog/${post.slug}`),
  "/links",
  "/privacy",
  "/terms",
  ...fs
    .readdirSync(path.join(__dirname, "..", "src", "content", "projects"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => `/projects/${f.replace(/\.json$/, "")}`),
];

const hashes = new Set();

for (const route of routes) {
  const outputPath =
    route === "/"
      ? path.join(buildDir, "index.html")
      : path.join(buildDir, route.slice(1), "index.html");

  if (!fs.existsSync(outputPath)) {
    throw new Error(`${route}: prerendered HTML is missing`);
  }

  const html = fs.readFileSync(outputPath, "utf8");
  if (!html.includes("data-prerendered")) {
    throw new Error(`${route}: prerender marker is missing`);
  }
  // entry-client.tsx hydrates only when this matches the current path.
  if (!html.includes(`data-prerendered="${route}"`)) {
    throw new Error(`${route}: prerender marker does not name this route`);
  }
  if (html.includes("<!--app-html-->")) {
    throw new Error(`${route}: unresolved app placeholder remains`);
  }

  // Each page must carry its own canonical, not the home page's.
  const canonical = `https://www.emmanuelu.com${route === "/" ? "/" : route}`;
  if (!html.includes(`rel="canonical" href="${canonical}"`)) {
    throw new Error(`${route}: canonical is missing or points elsewhere`);
  }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) {
    throw new Error(`${route}: expected exactly one <h1>`);
  }

  hashes.add(crypto.createHash("sha256").update(html).digest("hex"));
}

if (hashes.size !== routes.length) {
  throw new Error(
    `Expected ${routes.length} route-specific documents, found ${hashes.size}`,
  );
}

const notFound = fs.readFileSync(path.join(buildDir, "404.html"), "utf8");
if (!notFound.includes('name="robots" content="noindex"')) {
  throw new Error("404.html: missing noindex");
}

console.log(`Verified ${routes.length} unique prerendered route documents.`);
