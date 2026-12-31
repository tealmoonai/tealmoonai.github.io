import type { CSSProperties } from "react"

import { ParticleCanvas } from "@/components/particle-scene/particle-canvas"
import { driftingMoonScene } from "@/components/particle-scene/particle-scenes"
import { cn } from "@/lib/utils"

type DriftingMoonProps = {
  /** Position and a square size, e.g. "-right-24 top-10 size-96". */
  className: string
  /** How far it moves against the page while scrolling past. */
  drift?: string
}

/**
 * A faint particle moon behind a section that moves slower than the page. The
 * section needs `relative isolate overflow-clip`.
 */
export function DriftingMoon({ className, drift = "7rem" }: DriftingMoonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "parallax pointer-events-none absolute -z-10 opacity-45",
        className
      )}
      style={{ "--drift": drift } as CSSProperties}
    >
      <ParticleCanvas scene={driftingMoonScene} calm />
    </div>
  )
}
