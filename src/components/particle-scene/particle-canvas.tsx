import { useEffect, useRef } from "react"

import { useTheme } from "@/components/theme-provider"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

import { ParticlePainter } from "./particle-painter"
import type { Scene } from "./particle-scenes"

const STAGE_WIDTH = 480
const STAGE_HEIGHT = 320
/** The moment shown before a scene has played, and under reduced motion. */
const STILL_TIME = 4.6

type ParticleCanvasProps = {
  scene: Scene
  /** Set to false to freeze the scene, for example while it is covered. */
  active?: boolean
  /** Redraws half as often. For slow scenes in the background. */
  calm?: boolean
  className?: string
}

/**
 * Plays a small particle scene in the site's colors. It only runs while it is
 * active, on screen and in a visible tab.
 */
export function ParticleCanvas({
  scene,
  active = true,
  calm = false,
  className,
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const timeRef = useRef(STILL_TIME)
  const activeRef = useRef(active)
  const updateRef = useRef<(() => void) | null>(null)
  const still = useReducedMotion()
  const { theme } = useTheme()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!canvas || !context) return

    const style = getComputedStyle(canvas)
    const painter = new ParticlePainter(context, {
      main: style.getPropertyValue("--moon"),
      warm: style.getPropertyValue("--warm"),
    })
    const pointer = { x: 0, y: 0 }
    const target = { x: 0, y: 0 }
    let onScreen = false
    let frame = 0
    let last = 0

    function draw() {
      const { width, height } = canvas!
      const scale = Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT)
      context!.setTransform(1, 0, 0, 1, 0, 0)
      context!.clearRect(0, 0, width, height)
      context!.setTransform(
        scale,
        0,
        0,
        scale,
        (width - STAGE_WIDTH * scale) / 2,
        (height - STAGE_HEIGHT * scale) / 2
      )
      const extraX = (width / scale - STAGE_WIDTH) / 2
      const extraY = (height / scale - STAGE_HEIGHT) / 2
      const view = {
        left: -extraX,
        top: -extraY,
        right: STAGE_WIDTH + extraX,
        bottom: STAGE_HEIGHT + extraY,
      }
      scene({ painter, time: timeRef.current, pointer, view })
      painter.flush()
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (calm && now - last < 30) return
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      timeRef.current += delta
      const follow = 1 - Math.exp(-delta * 5)
      pointer.x += (target.x - pointer.x) * follow
      pointer.y += (target.y - pointer.y) * follow
      draw()
    }

    function update() {
      cancelAnimationFrame(frame)
      if (still || !activeRef.current || !onScreen || document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function onPointerMove(event: PointerEvent) {
      const box = canvas!.getBoundingClientRect()
      target.x = (event.clientX - box.left) / box.width - 0.5
      target.y = (event.clientY - box.top) / box.height - 0.5
    }

    function onPointerLeave() {
      target.x = 0
      target.y = 0
    }

    const resizeObserver = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      canvas.width = Math.round(canvas.clientWidth * ratio)
      canvas.height = Math.round(canvas.clientHeight * ratio)
      draw()
    })
    const screenObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      update()
    })
    updateRef.current = update
    resizeObserver.observe(canvas)
    screenObserver.observe(canvas)
    document.addEventListener("visibilitychange", update)
    canvas.addEventListener("pointermove", onPointerMove)
    canvas.addEventListener("pointerleave", onPointerLeave)

    return () => {
      cancelAnimationFrame(frame)
      updateRef.current = null
      resizeObserver.disconnect()
      screenObserver.disconnect()
      document.removeEventListener("visibilitychange", update)
      canvas.removeEventListener("pointermove", onPointerMove)
      canvas.removeEventListener("pointerleave", onPointerLeave)
    }
    // The theme is listed so the colors are read again when it changes.
  }, [scene, calm, still, theme])

  // Kept apart so that pausing doesn't set the canvas up again.
  useEffect(() => {
    activeRef.current = active
    updateRef.current?.()
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("block size-full", className)}
    />
  )
}
