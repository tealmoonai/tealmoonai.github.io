import { useEffect, useState, type RefObject } from "react"

/**
 * For cards that stack as the page scrolls: the index of the one in front.
 * That is the last card to have reached the middle of the screen.
 */
export function useFrontCard(listRef: RefObject<HTMLElement | null>) {
  const [front, setFront] = useState(0)

  useEffect(() => {
    const cards = Array.from(listRef.current?.children ?? [])
    const reached = new Set<number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const index = cards.indexOf(entry.target)
          if (entry.isIntersecting) reached.add(index)
          else reached.delete(index)
        }
        if (reached.size) setFront(Math.max(...reached))
      },
      // A thin line, a little below the middle of the screen.
      { rootMargin: "-55% 0px -44% 0px" }
    )
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [listRef])

  return front
}
