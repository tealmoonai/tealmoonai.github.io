import { ButtonLink } from "@/components/button-link"
import { DriftingMoon } from "@/components/drifting-moon"
import { PageIntro } from "@/components/page-intro"
import { RoadmapList } from "@/components/roadmap-list"
import { WindF1Feature } from "@/components/wind-f1-feature"
import { windF1Training } from "@/content/models"
import { paths } from "@/routes/paths"

export function ModelsPage() {
  return (
    <>
      <PageIntro
        title="Models"
        description="What we have released, and what we are exploring."
      />

      <WindF1Feature description="Our first fine-tuned 8B-parameter language model, published as a LoRA adapter." />

      <section className="tide relative isolate overflow-clip">
        <DriftingMoon className="-top-16 -right-24 size-72 lg:size-[30rem]" />
        <div className="shell py-16 lg:py-24">
          <h2 className="rise mb-10 title-section">How Wind F1 was made</h2>
          <ol className="relative grid grid-cols-1 gap-y-9 pl-7 lg:grid-cols-4 lg:gap-x-8 lg:pt-7 lg:pl-0">
            <span
              aria-hidden="true"
              className="draw-line absolute top-1 bottom-1 left-[0.3125rem] w-0.5 bg-linear-to-b from-moon to-warm lg:inset-x-0 lg:top-[0.3125rem] lg:bottom-auto lg:h-0.5 lg:w-auto lg:bg-linear-to-r"
            />
            {windF1Training.map((step) => (
              <li key={step.name} className="group relative">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-7 size-3 rounded-full border-2 border-moon bg-background transition-[scale,background-color] duration-300 group-last:border-warm group-last:bg-warm group-hover:scale-150 group-hover:bg-moon lg:-top-7 lg:left-0"
                />
                <h3 className="title-item">{step.name}</h3>
                <p className="mt-1.5 text-[0.9375rem] text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <h2 className="rise mb-8 title-section">What’s next</h2>
        <RoadmapList />
        <p className="mt-8 max-w-prose text-[0.9375rem] text-muted-foreground">
          Models are provided as is. Outputs can be wrong. Do not rely on them
          alone for medical, legal or financial decisions.
        </p>
      </section>

      <section className="tide">
        <div className="shell flex flex-col items-start justify-between gap-6 py-12 lg:flex-row lg:items-center lg:py-16">
          <div>
            <h2 className="title-section">Custom fine-tuning</h2>
            <p className="mt-2 max-w-lg text-muted-foreground">
              A model tuned on your own data, for your team or product.
              Available on request.
            </p>
          </div>
          <ButtonLink to={paths.custom}>Learn more</ButtonLink>
        </div>
      </section>
    </>
  )
}
