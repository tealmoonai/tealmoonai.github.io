import { Link } from "react-router"
import posts from "virtual:blog-index"

import { BlogPostCard } from "@/components/blog-post-card"
import { DriftingMoon } from "@/components/drifting-moon"
import { OnThisPage } from "@/components/on-this-page"
import { PageIntro } from "@/components/page-intro"
import { blogTopics, startHere } from "@/content/blog-topics"
import { blogPostPath, type BlogPostSummary } from "@/lib/blog"
import { trackPointer } from "@/lib/track-pointer"

const firstPosts = posts.filter(({ slug }) => startHere.includes(slug))
const topics = blogTopics
  .map((topic) => ({
    ...topic,
    posts: posts.filter((post) => post.topic === topic.id),
  }))
  .filter((topic) => topic.posts.length > 0)

function PostRow({ post }: { post: BlogPostSummary }) {
  return (
    <li className="border-b">
      <Link
        to={blogPostPath(post.slug)}
        viewTransition
        onPointerMove={trackPointer}
        className="group spotlight grid grid-cols-1 gap-x-8 gap-y-1 py-5 md:grid-cols-[1fr_1.2fr] md:items-baseline"
      >
        <h3 className="title-item transition-transform duration-300 group-hover:translate-x-1.5">
          {post.title}
        </h3>
        <p className="text-[0.9375rem] text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
          {post.description}
        </p>
      </Link>
    </li>
  )
}

export function BlogPage() {
  return (
    <>
      <PageIntro
        title="Blog"
        description="Plain guides to fine-tuning, running and testing open language models."
      />

      <section className="tide relative isolate overflow-clip">
        <DriftingMoon className="-top-10 -right-24 size-72 lg:size-[30rem]" />
        <div className="shell py-16 lg:py-20">
          <h2 className="rise mb-8 title-section">Start here</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {firstPosts.map((post) => (
              <li key={post.slug} className="rise">
                <BlogPostCard post={post} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="shell grid grid-cols-1 gap-10 py-16 lg:grid-cols-[14rem_1fr] lg:gap-16 lg:py-20">
        <OnThisPage label="Topics" items={topics} />
        <nav aria-label="Topics" className="flex flex-wrap gap-2 lg:hidden">
          {topics.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              className="rounded-full border bg-card px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:border-moon/60 hover:text-foreground"
            >
              {topic.title}
            </a>
          ))}
        </nav>
        <div className="min-w-0 space-y-16 lg:space-y-20">
          {topics.map((topic) => (
            <section key={topic.id} id={topic.id}>
              <h2 className="title-section">{topic.title}</h2>
              <p className="mt-2 mb-6 max-w-prose text-muted-foreground">
                {topic.description}
              </p>
              <ul className="border-t">
                {topic.posts.map((post) => (
                  <PostRow key={post.slug} post={post} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}
