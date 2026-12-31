import { RiMoonLine, RiSunLine } from "@remixicon/react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const iconClass =
  "absolute size-5 transition-[rotate,scale,opacity] duration-500"

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <Button
      variant="ghost"
      className={cn("relative size-10", className)}
      aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
      onClick={(event) => {
        const box = event.currentTarget.getBoundingClientRect()
        toggleTheme({
          x: box.left + box.width / 2,
          y: box.top + box.height / 2,
        })
      }}
    >
      <RiSunLine
        className={cn(
          iconClass,
          "scale-0 -rotate-90 opacity-0 dark:scale-100 dark:rotate-0 dark:opacity-100"
        )}
      />
      <RiMoonLine
        className={cn(iconClass, "dark:scale-0 dark:rotate-90 dark:opacity-0")}
      />
    </Button>
  )
}
