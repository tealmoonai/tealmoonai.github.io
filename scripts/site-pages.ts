import { blogPostPath } from "../src/lib/blog.ts"
import { pageMeta, type PageMeta } from "../src/routes/page-meta.ts"
import type { BlogSource } from "./blog-posts.ts"

export const SITE_URL = "https://tealmoonai.com"
export const SITE_NAME = "TealMoon AI"

/** A page to write as HTML. `post` is set for blog posts only. */
export type SitePage = { path: string; meta: PageMeta; post?: BlogSource }

export function pageUrl(path: string) {
  return `${SITE_URL}${path}`
}

export function sitePages(posts: BlogSource[]): SitePage[] {
  return [
    ...Object.entries(pageMeta).map(([path, meta]) => ({ path, meta })),
    ...posts.map((post) => ({
      path: blogPostPath(post.slug),
      meta: {
        title: `${post.title} | ${SITE_NAME}`,
        description: post.description,
      },
      post,
    })),
  ]
}
