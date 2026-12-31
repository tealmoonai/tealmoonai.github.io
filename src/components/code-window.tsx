import { useEffect, useState } from "react"
import { RiCheckLine, RiFileCopyLine } from "@remixicon/react"

import { PythonCode } from "@/components/python-code"
import { Button } from "@/components/ui/button"
import type { CodeStep } from "@/content/wind-f1-code"
import { trackPointer } from "@/lib/track-pointer"
import { cn } from "@/lib/utils"

type CodeWindowProps = { fileName: string; steps: CodeStep[] }

/**
 * Code split into steps. It walks through them, lighting up the lines of the
 * current one, until the reader picks a step.
 */
export function CodeWindow({ fileName, steps }: CodeWindowProps) {
  const [active, setActive] = useState(0)
  const [touring, setTouring] = useState(true)
  const [message, setMessage] = useState("Copy")

  useEffect(() => {
    if (message === "Copy") return
    const timer = setTimeout(() => setMessage("Copy"), 2000)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        steps.map((step) => step.code).join("\n\n") + "\n"
      )
      setMessage("Copied")
    } catch {
      setMessage("Couldn't copy")
    }
  }

  return (
    <div className="relative min-w-0">
      <div
        aria-hidden="true"
        className="absolute -inset-x-5 -inset-y-6 -z-10 bg-[radial-gradient(closest-side_at_30%_35%,var(--sky),transparent),radial-gradient(closest-side_at_80%_80%,var(--haze),transparent)]"
      />
      <figure
        onPointerMove={trackPointer}
        className="spotlight overflow-hidden rounded-2xl border border-foreground/12 bg-card/85 shadow-2xl shadow-[#04211d]/15"
      >
        <figcaption className="flex items-center justify-between gap-4 pt-2.5 pr-2.5 pl-5 text-sm text-muted-foreground">
          <span className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="breathe size-2 rounded-full bg-moon"
            />
            {fileName}
          </span>
          <Button
            variant="ghost"
            size="lg"
            className="rounded-full px-3"
            onClick={copy}
            aria-live="polite"
          >
            {message === "Copied" ? <RiCheckLine /> : <RiFileCopyLine />}
            {message}
          </Button>
        </figcaption>

        <div className="grid grid-cols-3 gap-2 px-4 pt-2.5">
          {steps.map((step, index) => (
            <button
              key={step.label}
              type="button"
              aria-pressed={index === active}
              onClick={() => {
                setActive(index)
                setTouring(false)
              }}
              className={cn(
                "relative rounded-md px-1 pt-1.5 pb-3 text-left text-[0.8125rem] font-medium transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring sm:text-sm",
                index === active ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {step.label}
              <span className="absolute inset-x-1 bottom-1 h-0.5 overflow-hidden rounded-full bg-foreground/12">
                {index === active && (
                  <span
                    className={cn(
                      "block h-full rounded-full bg-moon",
                      touring && "step-timer"
                    )}
                    onAnimationEnd={() =>
                      setActive((active + 1) % steps.length)
                    }
                  />
                )}
              </span>
            </button>
          ))}
        </div>

        <pre
          tabIndex={0}
          className="[scrollbar-width:thin] overflow-x-auto py-3 font-mono text-[0.75rem] leading-[1.6] sm:text-[0.8125rem]"
        >
          {steps.map((step, index) => (
            <code
              key={step.label}
              className={cn(
                "block w-max min-w-full border-l-2 px-5 py-2 transition-[opacity,background-color,border-color] duration-500",
                index === active
                  ? "border-moon bg-moon/10"
                  : "border-transparent opacity-65"
              )}
            >
              <PythonCode code={step.code} />
            </code>
          ))}
        </pre>
      </figure>
    </div>
  )
}
