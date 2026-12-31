import { useEffect } from "react"
import { useLocation } from "react-router"

import { notFoundMeta, pageMeta, type PageMeta } from "@/routes/page-meta"

/** Keeps the tab title and description in step with the current page. */
export function usePageMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/"
    const meta =
      (pageMeta as Record<string, PageMeta | undefined>)[path] ?? notFoundMeta
    document.title = meta.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description)
  }, [pathname])
}
