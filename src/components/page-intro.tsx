import type { CSSProperties, ReactNode } from "react"

import { AnimatedTitle } from "@/components/animated-title"
import { MoonCanvas } from "@/components/moon-scene/moon-canvas"
import { cn } from "@/lib/utils"

type PageIntroProps = {
  title: string
  /** For a wider measure, when titles are long. */
  titleClassName?: string
  description: string
  /** Fills the window, for a page with nothing below it. */
  fullHeight?: boolean
  children?: ReactNode
}

/** The opening of every page except home, with the moon beside the title. */
export function PageIntro({
  title,
  titleClassName,
  description,
  fullHeight = false,
  children,
}: PageIntroProps) {
  return (
    <section className="relative isolate overflow-clip border-b bg-[radial-gradient(30rem_18rem_at_96%_92%,var(--haze),transparent_72%),radial-gradient(52rem_30rem_at_78%_50%,var(--sky),transparent_74%)]">
      <div className="absolute inset-0 -z-10">
        <MoonCanvas layout={fullHeight ? "hero" : "page"} />
      </div>
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 left-0 -z-10 w-4/5 bg-linear-to-r from-background from-30% to-transparent lg:w-3/5",
          // On phones the moon sits above the text, so only shade the text.
          fullHeight &&
            "max-lg:top-1/2 max-lg:w-full max-lg:bg-linear-to-t max-lg:from-45%"
        )}
      />
      <div
        className={cn(
          "sink-away shell flex flex-col justify-end pb-10",
          fullHeight
            ? "min-h-svh pt-[44svh] lg:justify-center lg:pt-20 lg:pb-8"
            : "min-h-[22rem] pt-28 lg:min-h-[27rem] lg:pb-16"
        )}
      >
        <AnimatedTitle className={cn("max-w-[16ch]", titleClassName)}>
          {title}
        </AnimatedTitle>
        <p
          className="fade-up mt-4 max-w-xs text-base text-muted-foreground sm:max-w-md lg:text-lg"
          style={{ "--delay": "350ms" } as CSSProperties}
        >
          {description}
        </p>
        {children}
      </div>
    </section>
  )
}
