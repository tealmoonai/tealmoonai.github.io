import { resolve } from "node:path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

import { blogPosts } from "./scripts/blog-posts.ts"
import { staticRoutes } from "./scripts/static-routes.ts"

export default defineConfig({
  plugins: [react(), tailwindcss(), blogPosts(), staticRoutes()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "./src"),
    },
  },
  server: {
    port: 5173,
  },
  build: {
    // three.js is a single large chunk, loaded only by the home page hero.
    chunkSizeWarningLimit: 800,
  },
})
