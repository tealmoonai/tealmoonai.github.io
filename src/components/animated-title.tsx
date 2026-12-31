import type { CSSProperties } from "react"

import { cn } from "@/lib/utils"

type AnimatedTitleProps = { children: string; className?: string }

/** A page title whose words come into focus one after another. */
export function AnimatedTitle({ children, className }: AnimatedTitleProps) {
  return (
    <h1 className={cn("title-page", className)}>
      {children.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="word-in" style={{ "--i": index } as CSSProperties}>
            {word}
          </span>
        </span>
      ))}
    </h1>
  )
}
