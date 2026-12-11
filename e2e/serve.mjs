// Serves the built site the way GitHub Pages does: under /<name>/, not at a root. A page that imports "../dist/x.js"
// works at a root and fails on Pages, so the tests must not give it a root.
import { existsSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import process from "node:process";

const TYPES = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".md": "text/markdown",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

/** Routes the configured Pages address to the built site and answers other paths on that host with 404. */
export async function servePages(page, baseURL) {
  const { origin, pathname: prefix } = new URL(baseURL);
  const root = join(process.cwd(), "site");
  await page.route(`${origin}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    if (!pathname.startsWith(prefix)) return route.fulfill({ status: 404, body: "" });
    const rest = pathname.slice(prefix.length);
    const file = join(root, rest === "" || rest.endsWith("/") ? `${rest}index.html` : rest);
    if (!file.startsWith(root) || !existsSync(file) || !statSync(file).isFile())
      return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ body: readFileSync(file), contentType: TYPES[extname(file)] ?? "application/octet-stream" });
  });
}
