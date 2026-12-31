import { ContactBanner } from "@/components/contact-banner"
import { DriftingMoon } from "@/components/drifting-moon"
import { PageIntro } from "@/components/page-intro"
import { StatementList } from "@/components/statement-list"

const commitments = [
  {
    title: "Fine-tuning",
    description:
      "We adapt a TealMoon or open base model on your documents, support history, code or knowledge base so it answers in your terms.",
  },
  {
    title: "Your data stays yours",
    description:
      "Customer data is used only to build your model, under a written agreement. We do not use it to train our public models unless you say so in writing.",
  },
  {
    title: "Your choice of home",
    description:
      "Where it makes sense, we can deliver the tuned model for you to run on your own servers.",
  },
  {
    title: "Safe handling",
    description:
      "We can work with de-identified data, and we advise against sharing sensitive records unless you have the right to do so.",
  },
]

export function CustomPage() {
  return (
    <>
      <PageIntro
        title="Custom AI for your data"
        description="A model that knows your domain, tuned on your own information."
      />
      <section className="relative isolate overflow-clip">
        <DriftingMoon
          className="top-1/4 -right-32 size-80 lg:size-[34rem]"
          drift="10rem"
        />
        <div className="shell py-16 lg:py-24">
          <StatementList items={commitments} />
        </div>
      </section>
      <ContactBanner
        title="Interested?"
        description="Email us a short description of your use case and the kind of data you have."
      />
    </>
  )
}
