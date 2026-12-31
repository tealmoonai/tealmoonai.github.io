import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { flushSync } from "react-dom"

export type Theme = "light" | "dark"

type ThemeContextValue = {
  theme: Theme
  /** Switches theme, opening the new one out from a point on screen. */
  toggleTheme: (origin: { x: number; y: number }) => void
}

const STORAGE_KEY = "theme"
const pageColors: Record<Theme, string> = { light: "#f5fbfa", dark: "#051513" }

const ThemeContext = createContext<ThemeContextValue | null>(null)

/**
 * The script in index.html has already set the class before first paint. The
 * build has no document, so what is rendered must not depend on the theme.
 */
function currentTheme(): Theme {
  if (typeof document === "undefined") return "light"
  return document.documentElement.classList.contains("dark") ? "dark" : "light"
}

function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Storage can be blocked. The choice then lasts until the page closes.
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(currentTheme)

  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", pageColors[theme])
  }, [theme])

  const toggleTheme = useCallback<ThemeContextValue["toggleTheme"]>(
    ({ x, y }) => {
      const next = theme === "dark" ? "light" : "dark"
      const root = document.documentElement
      const apply = () => flushSync(() => setTheme(next))
      saveTheme(next)

      if (!document.startViewTransition) {
        apply()
        return
      }
      root.style.setProperty("--reveal-x", `${x}px`)
      root.style.setProperty("--reveal-y", `${y}px`)
      root.classList.add("theme-switching")
      document
        .startViewTransition(apply)
        .finished.finally(() => root.classList.remove("theme-switching"))
    },
    [theme]
  )

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext value={value}>{children}</ThemeContext>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used inside ThemeProvider")
  return context
}
