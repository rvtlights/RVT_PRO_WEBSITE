/**
 * Build-time static site generator.
 *
 * Runs after `vite build` (client) and `vite build --ssr` (a throwaway
 * server-rendering bundle). For each route, calls the same `render()` used
 * during development SSR to produce real HTML + <head> tags, then writes a
 * static index.html per route into dist/. The SSR bundle is deleted
 * afterwards — nothing server-side ships to production, this is purely a
 * build step.
 */
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const prerenderBundle = path.join(root, "dist/.prerender/entry-server.mjs");

const SITE_ORIGIN = "https://rvtlightspro.com";

interface SeoRoute {
  path: string;
  changefreq: string;
  priority: number;
}

const routes: SeoRoute[] = [
  { path: "/", changefreq: "weekly", priority: 1.0 },
  { path: "/services", changefreq: "monthly", priority: 0.8 },
  { path: "/contact", changefreq: "monthly", priority: 0.8 },
  { path: "/quote", changefreq: "monthly", priority: 0.8 },
  { path: "/faq", changefreq: "monthly", priority: 0.8 },
];

/** Prerendered but deliberately absent from sitemap.xml (noindex). */
const unlistedRoutes = ["/thank-you"];

function outputPathFor(routePath: string): string {
  if (routePath === "/") return path.join(distDir, "index.html");
  return path.join(distDir, routePath.replace(/^\//, ""), "index.html");
}

async function renderRoute(
  render: (url: string) => Promise<{ html: string; head: string; status: number }>,
  template: string,
  routePath: string,
): Promise<void> {
  const result = await render(routePath);
  const out = template
    .replace("<!--app-head-->", () => result.head)
    .replace("<!--app-html-->", () => result.html);
  const outPath = outputPathFor(routePath);
  await mkdir(path.dirname(outPath), { recursive: true });
  await writeFile(outPath, out, "utf-8");
  console.log(`prerendered ${routePath} -> ${path.relative(root, outPath)} (${result.status})`);
}

function buildSitemap(): string {
  const urls = routes
    .map((r) => {
      const loc = `${SITE_ORIGIN}${r.path}`;
      return [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <changefreq>${r.changefreq}</changefreq>`,
        `    <priority>${r.priority.toFixed(1)}</priority>`,
        "  </url>",
      ].join("\n");
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function main(): Promise<void> {
  const templatePath = path.join(distDir, "index.html");
  if (!existsSync(templatePath)) {
    throw new Error(`Client build not found at ${templatePath}. Run "vite build" first.`);
  }
  if (!existsSync(prerenderBundle)) {
    throw new Error(`SSR bundle not found at ${prerenderBundle}. Run "vite build --ssr src/entry-server.tsx" first.`);
  }

  const template = await readFile(templatePath, "utf-8");
  if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
    throw new Error("index.html is missing the <!--app-head--> / <!--app-html--> markers.");
  }

  const bundleUrl = `${pathToFileURL(prerenderBundle).href}?t=${Date.now()}`;
  const mod = (await import(/* @vite-ignore */ bundleUrl)) as {
    render: (url: string) => Promise<{ html: string; head: string; status: number }>;
  };

  for (const route of routes) {
    await renderRoute(mod.render, template, route.path);
  }
  for (const path of unlistedRoutes) {
    await renderRoute(mod.render, template, path);
  }

  // GitHub Pages serves 404.html for any unmatched path.
  const notFound = await mod.render("/__not_found__");
  const notFoundOut = template
    .replace("<!--app-head-->", () => notFound.head)
    .replace("<!--app-html-->", () => notFound.html);
  await writeFile(path.join(distDir, "404.html"), notFoundOut, "utf-8");
  console.log("prerendered 404 -> dist/404.html");

  await writeFile(path.join(distDir, "sitemap.xml"), buildSitemap(), "utf-8");
  console.log("wrote dist/sitemap.xml");

  await rm(path.join(distDir, ".prerender"), { recursive: true, force: true });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
