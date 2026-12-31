import type { ModelStatus } from "@/content/models"
import { cn } from "@/lib/utils"

const moons: Record<ModelStatus, string> = {
  Released: "border-moon bg-moon",
  "Launching soon":
    "breathe border-warm bg-linear-to-t from-warm from-60% to-transparent to-60%",
  "In development":
    "border-moon bg-linear-to-t from-moon from-35% to-transparent to-35%",
  Exploring: "border-moon",
}

/** A moon that fills up as a project gets closer to release. */
export function StatusLabel({ status }: { status: ModelStatus }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm whitespace-nowrap text-muted-foreground">
      <span
        aria-hidden="true"
        className={cn("size-3 rounded-full border", moons[status])}
      />
      {status}
    </span>
  )
}
