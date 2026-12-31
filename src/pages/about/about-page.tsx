import { RiArrowRightUpLine } from "@remixicon/react"

import { DriftingMoon } from "@/components/drifting-moon"
import { PageIntro } from "@/components/page-intro"
import { contactEmail, externalLinks } from "@/content/site"
import { trackPointer } from "@/lib/track-pointer"

const founders = [
  {
    name: "Ziyaad Saqlain",
    description:
      "Co-founder. Fine-tuned and released Wind F1 8B Crisp, our first model.",
  },
  {
    name: "Padipala Sreevaj",
    description: "Co-founder of TealMoon AI.",
  },
]

const channels = [
  {
    label: "Hugging Face",
    detail: "Models and adapters",
    href: externalLinks.huggingFace,
  },
  { label: "GitHub", detail: "Code", href: externalLinks.github },
  { label: "Email", detail: contactEmail, href: `mailto:${contactEmail}` },
]

export function AboutPage() {
  return (
    <>
      <PageIntro
        title="About TealMoon AI"
        description="A small team building AI in the open."
      />

      <section className="shell py-16 lg:py-24">
        <p className="rise max-w-3xl title-section font-medium">
          TealMoon AI is an early-stage AI startup. We fine-tune open models,
          publish them with clear documentation, and learn from the people who
          use them.
        </p>
        <p className="rise mt-5 max-w-lg text-muted-foreground">
          Our logo, a moon setting over calm water, reflects the tone we want:
          steady, clear and unhurried.
        </p>
      </section>

      <section className="tide relative isolate overflow-clip">
        <DriftingMoon className="-top-10 -right-24 size-72 lg:size-[30rem]" />
        <div className="shell py-16 lg:py-24">
          <h2 className="rise mb-8 title-section">Founders</h2>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {founders.map((founder) => (
              <li key={founder.name} className="rise">
                <div
                  onPointerMove={trackPointer}
                  className="group spotlight flex h-full items-center gap-5 rounded-2xl border bg-card p-6 transition-[translate,border-color] duration-300 hover:-translate-y-1 hover:border-moon/60"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-16 shrink-0 place-items-center rounded-full bg-linear-to-br from-[#83dccf] to-[#2f9184] text-2xl font-medium text-[#04211d] transition-transform duration-500 group-hover:scale-110"
                  >
                    {founder.name[0]}
                  </span>
                  <div className="min-w-0">
                    <h3 className="title-item">{founder.name}</h3>
                    <p className="mt-1 text-[0.9375rem] text-muted-foreground">
                      {founder.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-16 lg:py-24">
        <h2 className="rise mb-6 title-section">Find us</h2>
        <ul className="border-t">
          {channels.map((channel) => (
            <li key={channel.label} className="rise border-b">
              <a
                href={channel.href}
                {...(channel.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener",
                })}
                className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5 transition-[color,padding] duration-300 hover:px-2 hover:text-primary"
              >
                <span className="flex items-center gap-2 title-item font-medium">
                  {channel.label}
                  <RiArrowRightUpLine className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
                <span className="text-muted-foreground">{channel.detail}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
