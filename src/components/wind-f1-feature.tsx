import { RiArrowRightUpLine } from "@remixicon/react"

import { ButtonLink } from "@/components/button-link"
import { CodeWindow } from "@/components/code-window"
import { StatusLabel } from "@/components/status-label"
import { windF1Specs } from "@/content/models"
import { externalLinks } from "@/content/site"
import { windF1Steps } from "@/content/wind-f1-code"

/** Wind F1 beside the code that runs it. Used on the home and models pages. */
export function WindF1Feature({ description }: { description: string }) {
  return (
    <section className="shell grid grid-cols-1 items-center gap-12 py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24">
      <div className="rise min-w-0">
        <StatusLabel status="Released" />
        <h2 className="mt-3 title-section">Wind F1 8B Crisp</h2>
        <p className="mt-3 max-w-md text-muted-foreground">{description}</p>
        <dl className="my-7 max-w-md border-t">
          {windF1Specs.map((spec) => (
            <div
              key={spec.label}
              className="flex justify-between gap-6 border-b py-2.5 text-[0.9375rem] transition-[padding] duration-300 hover:px-2"
            >
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="text-right font-medium">{spec.value}</dd>
            </div>
          ))}
        </dl>
        <ButtonLink href={externalLinks.windF1}>
          View on Hugging Face
          <RiArrowRightUpLine className="transition-transform group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5" />
        </ButtonLink>
      </div>
      <div className="parallax min-w-0 [--drift:0.75rem] lg:[--drift:2.25rem]">
        <CodeWindow fileName="wind_f1.py" steps={windF1Steps} />
      </div>
    </section>
  )
}
