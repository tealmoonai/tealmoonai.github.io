import { useState } from "react"
import { RiMenuLine } from "@remixicon/react"
import { Link, NavLink } from "react-router"

import { MoonMark } from "@/components/moon-mark"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { legalNav, mainNav } from "@/content/site"
import { cn } from "@/lib/utils"
import { paths } from "@/routes/paths"

const mobileNav = [{ label: "Home", to: paths.home }, ...mainNav, ...legalNav]

/** A floating pill that stays in view while the page scrolls under it. */
export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-3 z-40 px-3 sm:top-4 sm:px-5">
      <div className="site-header mx-auto flex h-14 max-w-[70rem] items-center justify-between gap-4 rounded-full border border-foreground/12 bg-background/75 pr-2 pl-4 shadow-lg shadow-[#04211d]/10 backdrop-blur-md backdrop-saturate-150 md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          to={paths.home}
          viewTransition
          className="group flex shrink-0 items-center gap-2.5 justify-self-start font-semibold tracking-tight"
        >
          <MoonMark className="size-7 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:scale-110" />
          TealMoon AI
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-0.5 md:flex">
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              viewTransition
              className={({ isActive }) =>
                cn(
                  "relative rounded-full px-3.5 py-2 text-sm transition-colors hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="nav-pill absolute inset-0 rounded-full bg-moon/20"
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end">
          <ThemeToggle className="rounded-full" />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  className="size-10 rounded-full md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <RiMenuLine className="size-5" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col px-4">
                {mobileNav.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end
                    onClick={() => setMenuOpen(false)}
                    className="border-b py-3.5 text-xl font-medium tracking-tight aria-[current=page]:text-primary"
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
