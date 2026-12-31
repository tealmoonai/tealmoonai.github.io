import { useEffect } from "react"
import { useLocation, useMatches } from "react-router"

import { notFoundMeta, pageMeta, type PageMeta } from "@/routes/page-meta"

/** Keeps the tab title and description in step with the current page. */
export function usePageMeta() {
  const { pathname } = useLocation()
  // Blog posts load their own title and description with their text.
  const loaded = useMatches().at(-1)?.loaderData as
    { meta?: PageMeta } | undefined
  const path = pathname.replace(/\/*$/, "/")
  const { title, description } =
    loaded?.meta ??
    (pageMeta as Record<string, PageMeta | undefined>)[path] ??
    notFoundMeta

  useEffect(() => {
    document.title = title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", description)
  }, [title, description])
}
