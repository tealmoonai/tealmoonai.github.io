import type { PointerEvent } from "react"

/** Gives the `spotlight` class the pointer's position inside the element. */
export function trackPointer(event: PointerEvent<HTMLElement>) {
  const element = event.currentTarget
  const box = element.getBoundingClientRect()
  element.style.setProperty("--x", `${event.clientX - box.left}px`)
  element.style.setProperty("--y", `${event.clientY - box.top}px`)
}
