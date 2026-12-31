import { paths } from "../src/routes/paths.ts"
import { pageUrl, SITE_NAME, SITE_URL, type SitePage } from "./site-pages.ts"

const SOCIAL_IMAGE = `${SITE_URL}/social-card.png`

export function escapeMarkup(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

const organization = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/favicon.png`,
  email: "contact@tealmoonai.com",
  sameAs: ["https://huggingface.co/tealmoon", "https://github.com/tealmoonai"],
}

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": organization["@id"] },
}

function breadcrumbs(steps: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: steps.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: pageUrl(path),
    })),
  }
}

/** Facts about the page in the form search engines read (schema.org). */
function structuredData({ path, meta, post }: SitePage) {
  const graph: object[] = [organization, website]

  if (post) {
    graph.push(
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        url: pageUrl(path),
        mainEntityOfPage: pageUrl(path),
        image: SOCIAL_IMAGE,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "en",
        author: { "@id": organization["@id"] },
        publisher: { "@id": organization["@id"] },
      },
      breadcrumbs([
        { name: "Home", path: paths.home },
        { name: "Blog", path: paths.blog },
        { name: post.title, path },
      ])
    )
  } else if (path !== paths.home) {
    graph.push({
      "@type": path === paths.blog ? "Blog" : "WebPage",
      name: meta.title,
      description: meta.description,
      url: pageUrl(path),
      isPartOf: { "@id": website["@id"] },
    })
  }

  // "<" is escaped so that no text can close the script element.
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replaceAll("<", "\\u003c")
}

/** Everything a page's <head> says about it. */
export function pageHead(page: SitePage) {
  const { path, meta, post } = page
  const title = escapeMarkup(meta.title)
  const description = escapeMarkup(meta.description)

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="max-image-preview:large" />`,
    `<link rel="canonical" href="${pageUrl(path)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${SITE_NAME} blog" href="/blog/feed.xml" />`,
    `<meta property="og:type" content="${post ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${pageUrl(path)}" />`,
    `<meta property="og:image" content="${SOCIAL_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${SITE_NAME}: a teal moon over calm water" />`,
    ...(post
      ? [
          `<meta property="article:published_time" content="${post.published}" />`,
          `<meta property="article:modified_time" content="${post.updated}" />`,
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${structuredData(page)}</script>`,
  ].join("\n    ")
}
