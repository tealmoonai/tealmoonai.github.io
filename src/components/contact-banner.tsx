import { RiMailLine } from "@remixicon/react"

import { ButtonLink } from "@/components/button-link"
import { ParticleCanvas } from "@/components/particle-scene/particle-canvas"
import { orbitScene } from "@/components/particle-scene/particle-scenes"
import { contactEmail } from "@/content/site"

type ContactBannerProps = { title: string; description: string }

export function ContactBanner({ title, description }: ContactBannerProps) {
  return (
    <section className="shell pb-16 lg:pb-24">
      <div className="beacon relative isolate grid grid-cols-1 overflow-clip rounded-3xl md:grid-cols-[1.1fr_1fr]">
        <div className="px-6 pt-12 sm:px-10 md:py-14 lg:px-14 lg:py-16">
          <h2 className="max-w-lg title-section">{title}</h2>
          <p className="mt-3 max-w-md text-muted-foreground">{description}</p>
          <ButtonLink href={`mailto:${contactEmail}`} className="mt-7">
            <RiMailLine />
            {contactEmail}
          </ButtonLink>
        </div>
        <div className="relative h-64 md:h-auto">
          <ParticleCanvas scene={orbitScene} className="absolute inset-0" />
        </div>
      </div>
    </section>
  )
}
