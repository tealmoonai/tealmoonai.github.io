import { StrictMode } from "react"
import { renderToString } from "react-dom/server"
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router"

import { ThemeProvider } from "@/components/theme-provider"
import { routes } from "@/routes/routes"

const handler = createStaticHandler(routes)

/**
 * The HTML of one page. Runs during the build, so that search engines and
 * other readers get the text without running JavaScript.
 */
export async function prerender(url: string) {
  const context = await handler.query(new Request(url))
  if (context instanceof Response)
    throw new Error(`${url} answered with status ${context.status}`)
  if (context.errors) throw Object.values(context.errors)[0]

  return renderToString(
    <StrictMode>
      <ThemeProvider>
        <StaticRouterProvider
          router={createStaticRouter(handler.dataRoutes, context)}
          context={context}
          hydrate={false}
        />
      </ThemeProvider>
    </StrictMode>
  )
}
