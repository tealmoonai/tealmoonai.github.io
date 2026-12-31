import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { RouterProvider } from "react-router/dom"

import { ThemeProvider } from "@/components/theme-provider"
import { router, routerReady } from "@/routes/router"

import "./index.css"

// A page left open during a deployment asks for files that are gone.
window.addEventListener("vite:preloadError", () => window.location.reload())

const container = document.getElementById("root")!
const app = (
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>
)

// The build puts the finished page inside the container and notes its address.
// Take that over when it matches, and otherwise start from nothing.
const path = window.location.pathname.replace(/\/*$/, "/")
if (container.dataset.path === path) {
  void routerReady().then(() => hydrateRoot(container, app))
} else {
  container.replaceChildren()
  createRoot(container).render(app)
}
