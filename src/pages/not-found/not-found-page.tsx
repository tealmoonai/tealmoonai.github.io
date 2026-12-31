import { ButtonLink } from "@/components/button-link"
import { PageIntro } from "@/components/page-intro"
import { paths } from "@/routes/paths"

export function NotFoundPage() {
  return (
    <PageIntro
      fullHeight
      title="Page not found"
      description="There’s nothing at this address. It may have moved, or the link may be wrong."
    >
      <div className="mt-8">
        <ButtonLink to={paths.home}>Go to the home page</ButtonLink>
      </div>
    </PageIntro>
  )
}
