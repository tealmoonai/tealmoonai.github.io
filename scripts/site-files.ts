import { blogTopics } from "../src/content/blog-topics.ts"
import { roadmap, windF1Specs, windF1Training } from "../src/content/models.ts"
import { blogPostPath } from "../src/lib/blog.ts"
import { pageMeta } from "../src/routes/page-meta.ts"
import type { BlogSource } from "./blog-posts.ts"
import { escapeMarkup } from "./page-head.ts"
import { pageUrl, SITE_NAME, SITE_URL, type SitePage } from "./site-pages.ts"

const MODEL_URL = "https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora"

export function sitemap(pages: SitePage[]) {
  const urls = pages.map(({ path, post }) => {
    const changed = post ? `<lastmod>${post.updated}</lastmod>` : ""
    return `  <url><loc>${pageUrl(path)}</loc>${changed}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`
}

export function blogFeed(posts: BlogSource[]) {
  const items = [...posts]
    .sort((a, b) => b.published.localeCompare(a.published))
    .map(
      (post) => `    <item>
      <title>${escapeMarkup(post.title)}</title>
      <link>${pageUrl(blogPostPath(post.slug))}</link>
      <guid>${pageUrl(blogPostPath(post.slug))}</guid>
      <description>${escapeMarkup(post.description)}</description>
      <pubDate>${new Date(post.published).toUTCString()}</pubDate>
    </item>`
    )
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>${SITE_NAME} blog</title>
    <link>${pageUrl("/blog/")}</link>
    <description>${escapeMarkup(pageMeta["/blog/"].description)}</description>
    <language>en</language>
${items.join("\n")}
  </channel>
</rss>
`
}

const about = `# ${SITE_NAME}

> ${pageMeta["/"].description}

Released model: [Wind F1 8B Crisp](${MODEL_URL}).

${windF1Specs.map(({ label, value }) => `- ${label}: ${value}`).join("\n")}

How it was made:

${windF1Training.map(({ name, description }) => `- ${name}: ${description}`).join("\n")}

What comes next (goals, not released products):

${roadmap.map(({ name, status, description }) => `- ${name} (${status}): ${description}`).join("\n")}
`

/** A guide to the site for language models. See https://llmstxt.org. */
export function llmsText(posts: BlogSource[]) {
  const pages = Object.entries(pageMeta).map(
    ([path, { title, description }]) =>
      `- [${title.replace(` | ${SITE_NAME}`, "")}](${pageUrl(path)}): ${description}`
  )
  const topics = blogTopics.map(({ id, title }) => {
    const links = posts
      .filter(({ topic }) => topic === id)
      .map(
        (post) =>
          `- [${post.title}](${pageUrl(blogPostPath(post.slug))}): ${post.description}`
      )
    return `## Blog: ${title}\n\n${links.join("\n")}\n`
  })
  return `${about}
The full text of every blog post is in [llms-full.txt](${SITE_URL}/llms-full.txt).

## Pages

${pages.join("\n")}

${topics.join("\n")}`
}

/** The same introduction, followed by the text of every post. */
export function llmsFullText(posts: BlogSource[]) {
  const texts = posts.map(
    (post) =>
      `# ${post.title}\n\nSource: ${pageUrl(blogPostPath(post.slug))}\n\n> ${post.description}\n\n${post.markdown.replaceAll("](/", `](${SITE_URL}/`)}\n`
  )
  return [about, ...texts].join("\n---\n\n")
}
