import type { RouteObject } from "react-router"

import { privacyPolicy, termsOfUse } from "@/content/legal"
import { SiteLayout } from "@/layouts/site-layout"
import { AboutPage } from "@/pages/about/about-page"
import { CustomPage } from "@/pages/custom/custom-page"
import { HomePage } from "@/pages/home/home-page"
import { LegalPage } from "@/pages/legal/legal-page"
import { MissionPage } from "@/pages/mission/mission-page"
import { ModelsPage } from "@/pages/models/models-page"
import { NotFoundPage } from "@/pages/not-found/not-found-page"

import { paths } from "./paths"

/** The blog is loaded on demand, so other pages stay light. */
async function blog() {
  const { BlogPage } = await import("@/pages/blog/blog-page")
  return { Component: BlogPage }
}

async function blogPost() {
  const [{ BlogPostPage }, { loadBlogPost }] = await Promise.all([
    import("@/pages/blog/blog-post-page"),
    import("@/pages/blog/load-blog-post"),
  ])
  return { Component: BlogPostPage, loader: loadBlogPost }
}

/** Shared by the browser and by the build, which renders each page to HTML. */
export const routes: RouteObject[] = [
  {
    element: <SiteLayout />,
    // Shown only if a page is opened before its code has loaded.
    HydrateFallback: () => null,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.mission, element: <MissionPage /> },
      { path: paths.models, element: <ModelsPage /> },
      { path: paths.custom, element: <CustomPage /> },
      { path: paths.blog, lazy: blog },
      { path: `${paths.blog}:slug`, lazy: blogPost },
      {
        path: paths.privacy,
        element: <LegalPage key="privacy" document={privacyPolicy} />,
      },
      {
        path: paths.terms,
        element: <LegalPage key="terms" document={termsOfUse} />,
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]
