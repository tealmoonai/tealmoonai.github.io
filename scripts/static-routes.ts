import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import type { Plugin } from "vite"

import {
  notFoundMeta,
  pageMeta,
  type PageMeta,
} from "../src/routes/page-meta.ts"

const SITE_URL = "https://tealmoonai.com"

function escapeAttribute(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
}

function pageUrl(path: string) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}/`
}

function withMeta(html: string, meta: PageMeta, path?: string) {
  const title = escapeAttribute(meta.title)
  const description = escapeAttribute(meta.description)
  const tags = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="TealMoon AI" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${SITE_URL}/favicon.png" />`,
    `<meta name="twitter:card" content="summary" />`,
    path
      ? `<link rel="canonical" href="${pageUrl(path)}" />\n    <meta property="og:url" content="${pageUrl(path)}" />`
      : `<meta name="robots" content="noindex" />`,
  ].join("\n    ")

  return html.replace(/<title>.*?<\/title>/s, () => tags)
}

/**
 * GitHub Pages has no server-side routing, so this writes one HTML file per
 * route, each with its own title and description, plus 404.html and a sitemap.
 */
export function staticRoutes(): Plugin {
  let outDir = "dist"

  return {
    name: "static-routes",
    apply: "build",
    configResolved(config) {
      outDir = join(config.root, config.build.outDir)
    },
    async closeBundle() {
      const template = await readFile(join(outDir, "index.html"), "utf8")
      const routes = Object.entries(pageMeta)

      for (const [path, meta] of routes) {
        const folder = join(outDir, path)
        await mkdir(folder, { recursive: true })
        await writeFile(
          join(folder, "index.html"),
          withMeta(template, meta, path)
        )
      }

      await writeFile(
        join(outDir, "404.html"),
        withMeta(template, notFoundMeta)
      )

      const urls = routes
        .map(([path]) => `  <url><loc>${pageUrl(path)}</loc></url>`)
        .join("\n")
      await writeFile(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
      )
    },
  }
}
