import type { BlogTopicId } from "../content/blog-topics.ts"

export type BlogPostSummary = {
  slug: string
  title: string
  description: string
  topic: BlogTopicId
  /** Dates as YYYY-MM-DD. */
  published: string
  updated: string
  minutes: number
}

export type BlogHeading = { id: string; title: string }

export type BlogPost = BlogPostSummary & {
  /** Rendered at build time from our own Markdown files. */
  html: string
  headings: BlogHeading[]
  related: BlogPostSummary[]
}

export function blogPostPath(slug: string) {
  return `/blog/${slug}/`
}

export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  })
}
