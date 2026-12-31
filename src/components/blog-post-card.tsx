import { Link } from "react-router"

import { blogPostPath, type BlogPostSummary } from "@/lib/blog"
import { trackPointer } from "@/lib/track-pointer"

export function BlogPostCard({ post }: { post: BlogPostSummary }) {
  return (
    <Link
      to={blogPostPath(post.slug)}
      viewTransition
      onPointerMove={trackPointer}
      className="group spotlight flex h-full flex-col rounded-2xl border bg-card p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-moon/60"
    >
      <h3 className="title-item">{post.title}</h3>
      <p className="mt-2 text-[0.9375rem] text-muted-foreground">
        {post.description}
      </p>
      <p className="mt-auto pt-5 text-sm text-muted-foreground">
        {post.minutes} min read
      </p>
    </Link>
  )
}
