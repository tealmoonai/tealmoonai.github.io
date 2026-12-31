import type { CSSProperties } from "react"
import { RiArrowRightLine } from "@remixicon/react"

import { AnimatedTitle } from "@/components/animated-title"
import { ButtonLink } from "@/components/button-link"
import { MoonCanvas } from "@/components/moon-scene/moon-canvas"
import { externalLinks } from "@/content/site"
import { paths } from "@/routes/paths"

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties

export function HomeHero() {
  return (
    <section className="relative isolate overflow-clip bg-[radial-gradient(38rem_30rem_at_92%_78%,var(--haze),transparent_70%),radial-gradient(64rem_40rem_at_74%_42%,var(--sky),transparent_72%)]">
      <div className="absolute inset-0 -z-10">
        <MoonCanvas layout="hero" />
      </div>
      {/* Keeps the text readable where it sits over the water. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-linear-to-t from-background from-45% to-transparent lg:inset-y-0 lg:right-[45%] lg:h-full lg:bg-linear-to-r lg:from-25%"
      />
      <div className="sink-away shell flex min-h-svh flex-col justify-end pt-[44svh] pb-10 lg:justify-center lg:pt-20 lg:pb-8">
        <AnimatedTitle className="max-w-[13ch]">
          Practical AI models, built openly.
        </AnimatedTitle>
        <p
          className="fade-up mt-5 max-w-md text-base text-muted-foreground lg:text-lg"
          style={delay(450)}
        >
          We fine-tune language models that you can run, study and build on.
        </p>
        <div className="fade-up mt-7 flex flex-wrap gap-3" style={delay(600)}>
          <ButtonLink to={paths.models}>
            See our models
            <RiArrowRightLine className="transition-transform group-hover/button:translate-x-1" />
          </ButtonLink>
          <ButtonLink
            href={externalLinks.huggingFace}
            variant="outline"
            className="bg-background/50 backdrop-blur-sm"
          >
            Hugging Face
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}
