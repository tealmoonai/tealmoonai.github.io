import type { LoaderFunctionArgs } from "react-router"

import type { BlogPost } from "@/lib/blog"
import type { PageMeta } from "@/routes/page-meta"

/** One small file per post, fetched only when that post is opened. */
const files = import.meta.glob<BlogPost>("/src/content/blog/*.md", {
  import: "default",
})

export type BlogPostData = { post: BlogPost | null; meta?: PageMeta }

export async function loadBlogPost({
  params,
}: LoaderFunctionArgs): Promise<BlogPostData> {
  const load = files[`/src/content/blog/${params.slug}.md`]
  if (!load) return { post: null }

  const post = await load()
  return {
    post,
    meta: {
      title: `${post.title} | TealMoon AI`,
      description: post.description,
    },
  }
}
