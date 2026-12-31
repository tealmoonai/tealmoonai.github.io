import { mkdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { pathToFileURL } from "node:url"
import { build, type Plugin } from "vite"

import { notFoundMeta } from "../src/routes/page-meta.ts"
import { loadPosts } from "./blog-posts.ts"
import { escapeMarkup, pageHead } from "./page-head.ts"
import { blogFeed, llmsFullText, llmsText, sitemap } from "./site-files.ts"
import { pageUrl, sitePages } from "./site-pages.ts"

type Prerender = (url: string) => Promise<string>

const EMPTY_ROOT = '<div id="root"></div>'

/** Builds src/prerender.tsx for Node.js and loads it. */
async function loadPrerender(root: string): Promise<Prerender> {
  const outDir = join(root, "node_modules/.prerender")
  await build({
    root,
    logLevel: "warn",
    build: {
      ssr: "src/prerender.tsx",
      outDir,
      emptyOutDir: true,
      copyPublicDir: false,
      rolldownOptions: { output: { entryFileNames: "prerender.mjs" } },
    },
  })
  const url = pathToFileURL(join(outDir, "prerender.mjs")).href
  const module = (await import(url)) as { prerender: Prerender }
  return module.prerender
}

/**
 * GitHub Pages has no server-side routing, so this writes one finished HTML
 * file per page, plus 404.html, the sitemap, the blog feed and the llms.txt
 * files.
 */
export function staticRoutes(): Plugin {
  let root = ""
  let outDir = ""

  return {
    name: "static-routes",
    // Not for the build that loadPrerender starts.
    apply: (config, { command }) => command === "build" && !config.build?.ssr,
    configResolved(config) {
      root = config.root
      outDir = join(config.root, config.build.outDir)
    },
    async closeBundle(error) {
      if (error) return

      const template = await readFile(join(outDir, "index.html"), "utf8")
      if (!template.includes(EMPTY_ROOT))
        throw new Error("index.html has no empty root element")
      const withHead = (head: string) =>
        template.replace(/<title>.*?<\/title>/s, () => head)

      const posts = loadPosts()
      const pages = sitePages(posts)
      const prerender = await loadPrerender(root)

      for (const page of pages) {
        const content = await prerender(pageUrl(page.path))
        const folder = join(outDir, page.path)
        await mkdir(folder, { recursive: true })
        await writeFile(
          join(folder, "index.html"),
          withHead(pageHead(page)).replace(
            EMPTY_ROOT,
            () => `<div id="root" data-path="${page.path}">${content}</div>`
          )
        )
      }

      const files = {
        "404.html": withHead(
          `<title>${escapeMarkup(notFoundMeta.title)}</title>\n    <meta name="description" content="${escapeMarkup(notFoundMeta.description)}" />\n    <meta name="robots" content="noindex" />`
        ),
        "sitemap.xml": sitemap(pages),
        "blog/feed.xml": blogFeed(posts),
        "llms.txt": llmsText(posts),
        "llms-full.txt": llmsFullText(posts),
      }
      for (const [name, text] of Object.entries(files))
        await writeFile(join(outDir, name), text)
    },
  }
}
