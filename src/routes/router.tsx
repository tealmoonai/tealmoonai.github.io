import { createBrowserRouter } from "react-router"

import { paths } from "./paths"
import { routes } from "./routes"

/** The first version of the site used links such as /#about. */
function redirectOldHashLinks() {
  const { pathname, hash } = window.location
  const target = `/${hash.slice(1)}/`
  const known = (Object.values(paths) as string[]).includes(target)
  if (pathname === "/" && hash.length > 1 && known) {
    window.history.replaceState(null, "", target)
  }
}

redirectOldHashLinks()

export const router = createBrowserRouter(routes)

/** Resolves once the first page's code and content have loaded. */
export function routerReady() {
  return new Promise<void>((resolve) => {
    if (router.state.initialized) return resolve()
    const stop = router.subscribe((state) => {
      if (!state.initialized) return
      stop()
      resolve()
    })
  })
}
