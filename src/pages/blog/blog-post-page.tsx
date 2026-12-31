import type { CSSProperties, MouseEvent } from "react"
import { Link, useLoaderData, useNavigate } from "react-router"

import { BlogPostCard } from "@/components/blog-post-card"
import { ContactBanner } from "@/components/contact-banner"
import { DriftingMoon } from "@/components/drifting-moon"
import { OnThisPage } from "@/components/on-this-page"
import { PageIntro } from "@/components/page-intro"
import { blogTopics } from "@/content/blog-topics"
import { formatPostDate } from "@/lib/blog"
import { NotFoundPage } from "@/pages/not-found/not-found-page"
import { paths } from "@/routes/paths"

import type { BlogPostData } from "./load-blog-post"

export function BlogPostPage() {
  const { post } = useLoaderData<BlogPostData>()
  const navigate = useNavigate()

  if (!post) return <NotFoundPage />

  const topic = blogTopics.find(({ id }) => id === post.topic)!

  /** Links in the text are plain HTML, so open our own pages in the app. */
  function followLink(event: MouseEvent<HTMLElement>) {
    const link = (event.target as Element).closest("a")
    const href = link?.getAttribute("href")
    const plainClick =
      event.button === 0 &&
      !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
    if (!href?.startsWith("/") || !plainClick) return
    event.preventDefault()
    navigate(href, { viewTransition: true })
  }

  return (
    <>
      <PageIntro
        title={post.title}
        titleClassName="max-w-[21ch]"
        description={post.description}
      >
        <p
          className="fade-up mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground"
          style={{ "--delay": "450ms" } as CSSProperties}
        >
          <Link to={paths.blog} viewTransition className="text-link">
            Blog
          </Link>
          <Link
            to={`${paths.blog}#${topic.id}`}
            viewTransition
            className="text-link"
          >
            {topic.title}
          </Link>
          <time dateTime={post.published}>
            {formatPostDate(post.published)}
          </time>
          <span>{post.minutes} min read</span>
        </p>
      </PageIntro>

      <div className="shell grid grid-cols-1 gap-14 py-16 lg:grid-cols-[17rem_1fr] lg:gap-20 lg:py-20">
        <OnThisPage items={post.headings} />
        <article
          className="article max-w-prose min-w-0"
          onClick={followLink}
          dangerouslySetInnerHTML={{ __html: post.html }}
        />
      </div>

      <section className="tide relative isolate mb-16 overflow-clip lg:mb-24">
        <DriftingMoon className="-top-10 -right-24 size-72 lg:size-[30rem]" />
        <div className="shell py-16 lg:py-20">
          <h2 className="rise mb-8 title-section">Keep reading</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {post.related.map((related) => (
              <li key={related.slug} className="rise">
                <BlogPostCard post={related} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBanner
        title="A model tuned on your own data"
        description="Tell us about your use case and the kind of data you have. It stays yours, under a written agreement."
      />
    </>
  )
}
