/** Modules made by the `blog-posts` Vite plugin (scripts/blog-posts.ts). */

declare module "virtual:blog-index" {
  const posts: import("../lib/blog").BlogPostSummary[]
  export default posts
}

declare module "*.md" {
  const post: import("../lib/blog").BlogPost
  export default post
}
