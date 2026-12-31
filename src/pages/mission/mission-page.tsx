import { ButtonLink } from "@/components/button-link"
import { DriftingMoon } from "@/components/drifting-moon"
import { PageIntro } from "@/components/page-intro"
import { StatementList } from "@/components/statement-list"
import { paths } from "@/routes/paths"

const principles = [
  {
    title: "Open by default",
    description:
      "We share models and notes so others can verify our work and build on it.",
  },
  {
    title: "Useful before flashy",
    description:
      "We tune for clear, accurate answers on real tasks instead of chasing headlines.",
  },
  {
    title: "Learning from people",
    description:
      "Feedback from real users makes models better. We ask clearly, explain how we use it, and let you opt out.",
  },
  {
    title: "Within reach",
    description:
      "Smaller models that run on local hardware put AI in more hands, including in more languages.",
  },
  {
    title: "Responsible",
    description:
      "We state limits plainly, especially in sensitive areas like health, and ask people to keep a human in the loop.",
  },
]

export function MissionPage() {
  return (
    <>
      <PageIntro
        title="Our mission"
        description="Make capable AI easier to use, inspect and own."
      />
      <section className="tide relative isolate overflow-clip">
        <DriftingMoon
          className="top-1/4 -right-40 size-80 lg:size-[34rem]"
          drift="10rem"
        />
        <div className="shell py-16 lg:py-24">
          <StatementList items={principles} />
          <div className="mt-12 flex flex-wrap gap-3">
            <ButtonLink to={paths.models}>See our models</ButtonLink>
            <ButtonLink to={paths.about} variant="secondary">
              Meet the founders
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
