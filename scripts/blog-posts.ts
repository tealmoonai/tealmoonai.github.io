import { readdirSync, readFileSync } from "node:fs"
import { basename, join, resolve } from "node:path"
import { Marked, Renderer } from "marked"
import type { Plugin } from "vite"

import { blogTopics, type BlogTopicId } from "../src/content/blog-topics.ts"
import {
  blogPostPath,
  type BlogHeading,
  type BlogPost,
  type BlogPostSummary,
} from "../src/lib/blog.ts"
import { paths } from "../src/routes/paths.ts"

const POSTS_DIR = resolve(import.meta.dirname, "../src/content/blog")
const INDEX_ID = "virtual:blog-index"
const RELATED_COUNT = 3
const WORDS_PER_MINUTE = 200

/** A post as written: its details plus the Markdown body. */
export type BlogSource = BlogPostSummary & { markdown: string }

function parsePost(file: string): BlogSource {
  const text = readFileSync(join(POSTS_DIR, file), "utf8").replaceAll(
    "\r\n",
    "\n"
  )
  const match = /^---\n(.*?)\n---\n(.*)$/s.exec(text)
  if (!match) throw new Error(`${file}: details between --- lines are missing`)

  const fields = new Map(
    match[1].split("\n").map((line) => {
      const colon = line.indexOf(":")
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()]
    })
  )
  const field = (name: string) => {
    const value = fields.get(name)
    if (!value) throw new Error(`${file}: "${name}" is missing`)
    return value
  }
  const date = (name: string, value: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
      throw new Error(`${file}: "${name}" must look like 2026-01-31`)
    return value
  }

  const topic = field("topic")
  if (!blogTopics.some(({ id }) => id === topic))
    throw new Error(`${file}: unknown topic "${topic}"`)

  const markdown = match[2].trim()
  const published = date("published", field("published"))
  return {
    slug: basename(file, ".md"),
    title: field("title"),
    description: field("description"),
    topic: topic as BlogTopicId,
    published,
    updated: date("updated", fields.get("updated") ?? published),
    minutes: Math.max(
      1,
      Math.round(markdown.split(/\s+/).length / WORDS_PER_MINUTE)
    ),
    markdown,
  }
}

/** Every post, grouped by topic and then by title. */
export function loadPosts(): BlogSource[] {
  const order = blogTopics.map(({ id }) => id)
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md"))
    .map(parsePost)
    .sort(
      (a, b) =>
        order.indexOf(a.topic) - order.indexOf(b.topic) ||
        a.title.localeCompare(b.title, "en")
    )
}

function summarize(post: BlogSource): BlogPostSummary {
  const { slug, title, description, topic, published, updated, minutes } = post
  return { slug, title, description, topic, published, updated, minutes }
}

/** The next posts in the same topic, so each one is linked equally often. */
function relatedPosts(post: BlogSource, posts: BlogSource[]) {
  const sameTopic = posts.filter(({ topic }) => topic === post.topic)
  const start = sameTopic.findIndex(({ slug }) => slug === post.slug) + 1
  return [...sameTopic.slice(start), ...sameTopic.slice(0, start - 1)]
    .slice(0, RELATED_COUNT)
    .map(summarize)
}

function toId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

export function renderPost(post: BlogSource, posts: BlogSource[]): BlogPost {
  const headings: BlogHeading[] = []
  const knownPaths = new Set<string>([
    ...Object.values(paths),
    ...posts.map(({ slug }) => blogPostPath(slug)),
  ])

  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const id = toId(text)
        if (depth === 2) headings.push({ id, title: text.replaceAll("`", "") })
        return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`
      },
      link(token) {
        const { href } = token
        if (href.startsWith("/") && !knownPaths.has(href))
          throw new Error(`${post.slug}.md: link to unknown page ${href}`)
        const link = Renderer.prototype.link.call(this, token)
        return href.startsWith("http")
          ? link.replace("<a ", '<a target="_blank" rel="noopener" ')
          : link
      },
      // Both can be wider than a phone, so they scroll sideways.
      table(token) {
        return `<div class="table-scroll" tabindex="0">${Renderer.prototype.table.call(this, token)}</div>\n`
      },
      code(token) {
        return Renderer.prototype.code
          .call(this, token)
          .replace("<pre>", '<pre tabindex="0">')
      },
    },
  })

  const html = marked.parse(post.markdown, { async: false })
  return {
    ...summarize(post),
    html,
    headings,
    related: relatedPosts(post, posts),
  }
}

/**
 * Turns the Markdown files in src/content/blog into modules: one per post, and
 * `virtual:blog-index` with the details of all of them.
 */
export function blogPosts(): Plugin {
  const toModule = (value: unknown) => ({
    code: `export default ${JSON.stringify(value)}`,
    map: null,
    moduleType: "js" as const,
  })

  return {
    name: "blog-posts",
    resolveId(id) {
      return id === INDEX_ID ? `\0${INDEX_ID}` : undefined
    },
    load(id) {
      if (id !== `\0${INDEX_ID}`) return
      const posts = loadPosts()
      for (const { slug } of posts)
        this.addWatchFile(join(POSTS_DIR, `${slug}.md`))
      return toModule(posts.map(summarize))
    },
    transform(_code, id) {
      if (!id.endsWith(".md")) return
      const posts = loadPosts()
      const post = posts.find(({ slug }) => slug === basename(id, ".md"))
      if (post) return toModule(renderPost(post, posts))
    },
  }
}
