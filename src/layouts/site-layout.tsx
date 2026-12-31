import { Outlet, ScrollRestoration } from "react-router"

import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { usePageMeta } from "@/hooks/use-page-meta"

export function SiteLayout() {
  usePageMeta()

  return (
    <div className="flex min-h-svh flex-col">
      <a
        href="#content"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="content" tabIndex={-1} className="flex-1 outline-none">
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration
        // The first page of a visit always has the key "default".
        getKey={({ key, pathname }) => (key === "default" ? pathname : key)}
      />
    </div>
  )
}
