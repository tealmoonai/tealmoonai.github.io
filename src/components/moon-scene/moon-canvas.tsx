import { useEffect, useEffectEvent, useRef, useState } from "react"

import { MoonMark } from "@/components/moon-mark"
import { useTheme } from "@/components/theme-provider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

import type { MoonLayout, MoonScene } from "./moon-scene"

/**
 * The 3D moon, filling its nearest positioned parent. It starts when it first
 * comes near the screen, and falls back to the flat logo without WebGL.
 */
export function MoonCanvas({ layout }: { layout: MoonLayout }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sceneRef = useRef<MoonScene | null>(null)
  const [failed, setFailed] = useState(false)
  const still = useReducedMotion()
  const { theme } = useTheme()
  const day = theme === "light"
  const isDay = useEffectEvent(() => day)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cancelled = false
    let started = false
    let onScreen = false

    function start(target: HTMLCanvasElement) {
      started = true
      import("./moon-scene")
        .then(({ createMoonScene }) => {
          if (cancelled) return
          sceneRef.current = createMoonScene(target, {
            still,
            day: isDay(),
            layout,
          })
          // It may have been scrolled past while loading.
          sceneRef.current.setVisible(onScreen)
        })
        .catch(() => {
          if (!cancelled) setFailed(true)
        })
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        if (onScreen && !started) start(canvas)
        sceneRef.current?.setVisible(onScreen)
      },
      { rootMargin: "100px" }
    )
    observer.observe(canvas)

    return () => {
      cancelled = true
      observer.disconnect()
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [still, layout])

  useEffect(() => {
    sceneRef.current?.setDay(day)
  }, [day])

  if (failed) {
    return (
      <MoonMark className="absolute top-20 right-[8%] h-1/2 max-w-[40%] opacity-60" />
    )
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 size-full"
    />
  )
}
