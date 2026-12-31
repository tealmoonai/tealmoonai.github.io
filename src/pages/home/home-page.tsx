import { RiArrowRightLine } from "@remixicon/react"
import { Link } from "react-router"

import { ContactBanner } from "@/components/contact-banner"
import { DriftingMoon } from "@/components/drifting-moon"
import { RoadmapList } from "@/components/roadmap-list"
import { WindF1Feature } from "@/components/wind-f1-feature"
import { paths } from "@/routes/paths"

import { HomeHero } from "./components/home-hero"
import { ServiceStack } from "./components/service-stack"

export function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="tide relative isolate overflow-clip">
        <DriftingMoon className="-top-20 -right-28 size-80 lg:size-[34rem]" />
        <div className="shell py-16 lg:py-24">
          <h2 className="rise mb-8 title-section lg:mb-10">What we do</h2>
          <ServiceStack />
        </div>
      </section>

      <WindF1Feature description="Our first fine-tuned language model, trained to give direct answers without the fluff. Load the adapter and run it yourself." />

      <section className="relative isolate overflow-clip">
        <DriftingMoon className="top-24 -left-40 size-80 lg:size-[36rem]" />
        <div className="shell pb-16 lg:pb-24">
          <div className="rise mb-10 grid grid-cols-1 gap-x-12 gap-y-4 lg:grid-cols-[1fr_1.4fr]">
            <h2 className="title-section">Where we’re heading</h2>
            <div>
              <p className="max-w-prose text-muted-foreground">
                We are building more Wind language models, including reasoning
                models that work through problems step by step. After that we
                plan to explore vision models, tools that support reading
                medical images such as X-rays, and models that work well in
                local languages. These are goals, not released products.
              </p>
              <Link
                to={paths.mission}
                viewTransition
                className="group mt-3 inline-flex items-center gap-2 py-1 font-medium text-link"
              >
                Read our mission
                <RiArrowRightLine className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          <RoadmapList />
        </div>
      </section>

      <ContactBanner
        title="A model tuned on your own data"
        description="Tell us about your use case and the kind of data you have. It stays yours, under a written agreement."
      />
    </>
  )
}
