import { useRef, type CSSProperties } from "react"
import { Link } from "react-router"

import { ParticleCanvas } from "@/components/particle-scene/particle-canvas"
import {
  chatScene,
  customScene,
  fineTuneScene,
  localScene,
  publishScene,
} from "@/components/particle-scene/particle-scenes"
import { useFrontCard } from "@/hooks/use-front-card"
import { cn } from "@/lib/utils"
import { paths } from "@/routes/paths"

const services = [
  {
    title: "Fine-tune",
    description:
      "We adapt strong open base models to be clearer, more useful and more reliable for everyday tasks.",
    scene: fineTuneScene,
  },
  {
    title: "Publish",
    description:
      "Weights and adapters go on Hugging Face and code on GitHub, so anyone can test and reuse them.",
    scene: publishScene,
  },
  {
    title: "Run locally",
    description:
      "We favor models that fit on modest hardware, so your data can stay on your own machine.",
    scene: localScene,
  },
  {
    title: "Chat for free",
    description:
      "TealMoon Chat, at chat.tealmoonai.com, will let anyone try our first models at no cost.",
    scene: chatScene,
  },
  {
    title: "Custom AI",
    description:
      "If you want, we can fine-tune a model on your own data, kept private to you.",
    scene: customScene,
    link: paths.custom,
  },
]

/**
 * Cards that pin under the header while the next one slides over them. Only
 * the card in front plays its scene, which keeps scrolling smooth.
 */
export function ServiceStack() {
  const listRef = useRef<HTMLOListElement>(null)
  const front = useFrontCard(listRef)

  return (
    <ol
      ref={listRef}
      className="stack flex flex-col gap-10"
      style={{ "--count": services.length } as CSSProperties}
    >
      {services.map(({ title, description, scene, link }, index) => (
        <li
          key={title}
          className="sticky top-[calc(5.25rem+var(--i)*0.6rem)]"
          style={{ "--i": index } as CSSProperties}
        >
          <div className="stack-card relative grid min-h-[min(27rem,68svh)] grid-cols-1 overflow-clip rounded-3xl border bg-card bg-[radial-gradient(45rem_30rem_at_82%_25%,var(--sky),transparent_75%),radial-gradient(30rem_16rem_at_58%_108%,var(--haze),transparent_75%)] lg:grid-cols-[1fr_1.5fr]">
            <div
              className={cn(
                "flex flex-col justify-end p-6 transition-[opacity,translate] duration-700 sm:p-9 lg:p-11",
                index !== front && "lg:translate-y-4 lg:opacity-60"
              )}
            >
              <h3 className="title-section">{title}</h3>
              <p className="mt-3 max-w-sm text-muted-foreground">
                {description}
              </p>
              {link && (
                <Link
                  to={link}
                  viewTransition
                  className="mt-4 self-start font-medium text-link"
                >
                  How it works
                </Link>
              )}
            </div>
            <div className="layer relative order-first h-60 lg:order-last lg:h-auto">
              <ParticleCanvas
                scene={scene}
                active={index === front}
                className="absolute inset-0"
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  )
}
