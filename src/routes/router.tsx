import { createBrowserRouter } from "react-router"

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

/** The first version of the site used links such as /#about. */
function redirectOldHashLinks() {
  const { pathname, hash } = window.location
  const target = `/${hash.slice(1)}`
  const known = (Object.values(paths) as string[]).includes(target)
  if (pathname === "/" && hash.length > 1 && known) {
    window.history.replaceState(null, "", target)
  }
}

redirectOldHashLinks()

export const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: paths.home, element: <HomePage /> },
      { path: paths.about, element: <AboutPage /> },
      { path: paths.mission, element: <MissionPage /> },
      { path: paths.models, element: <ModelsPage /> },
      { path: paths.custom, element: <CustomPage /> },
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
])
