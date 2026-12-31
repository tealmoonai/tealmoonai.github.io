export type Tone = "main" | "warm"

export type Point = { x: number; y: number }

const ALPHA_STEPS = 6
const TAU = Math.PI * 2

/** The gaps in the logo, as heights on a unit sphere with y pointing up. */
const gaps = [
  [-0.56, -0.48],
  [-0.71, -0.62],
  [-0.85, -0.76],
]

/** A repeatable random number from 0 to 1 for each whole number. */
export function random(seed: number) {
  const value = Math.sin(seed * 127.1 + 11.7) * 43758.5453
  return value - Math.floor(value)
}

export function ease(from: number, to: number, value: number) {
  const x = Math.min(Math.max((value - from) / (to - from), 0), 1)
  return x * x * (3 - 2 * x)
}

/** A point on a curve from `a` to `b` that bends towards `bend`. */
export function curve(a: Point, bend: Point, b: Point, t: number): Point {
  const s = 1 - t
  return {
    x: s * s * a.x + 2 * s * t * bend.x + t * t * b.x,
    y: s * s * a.y + 2 * s * t * bend.y + t * t * b.y,
  }
}

/**
 * Collects dots, then draws them grouped by color and opacity. A few large
 * paths are far cheaper than many small ones, or than stamping images.
 */
export class ParticlePainter {
  readonly context: CanvasRenderingContext2D
  readonly colors: Record<Tone, string>
  private groups: Record<Tone, number[][]> = {
    main: Array.from({ length: ALPHA_STEPS }, () => []),
    warm: Array.from({ length: ALPHA_STEPS }, () => []),
  }

  constructor(context: CanvasRenderingContext2D, colors: Record<Tone, string>) {
    this.context = context
    this.colors = colors
  }

  dot(
    x: number,
    y: number,
    radius: number,
    alpha: number,
    tone: Tone = "main"
  ) {
    const step = Math.min(Math.round(alpha * ALPHA_STEPS), ALPHA_STEPS)
    if (step > 0) this.groups[tone][step - 1].push(x, y, radius)
  }

  line(from: Point, bend: Point, to: Point, alpha: number, width = 1.5) {
    const { context } = this
    context.globalAlpha = alpha
    context.strokeStyle = this.colors.main
    context.lineWidth = width
    context.beginPath()
    context.moveTo(from.x, from.y)
    context.quadraticCurveTo(bend.x, bend.y, to.x, to.y)
    context.stroke()
  }

  box(
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    { fill = 0, stroke = 0 }: { fill?: number; stroke?: number }
  ) {
    const { context } = this
    context.beginPath()
    context.roundRect(x, y, width, height, radius)
    if (fill) {
      context.globalAlpha = fill
      context.fillStyle = this.colors.main
      context.fill()
    }
    if (stroke) {
      context.globalAlpha = stroke
      context.strokeStyle = this.colors.main
      context.lineWidth = 2
      context.stroke()
    }
  }

  /** The TealMoon moon in dots, slowly turning. `swell` lifts its surface. */
  moon(
    center: Point,
    radius: number,
    time: number,
    count: number,
    swell: (x: number, y: number, z: number) => number = () => 0
  ) {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < count; i++) {
      const y = 1 - (2 * (i + 0.5)) / count
      if (gaps.some(([low, high]) => y > low && y < high)) continue
      const ring = Math.sqrt(1 - y * y)
      const angle = goldenAngle * i + time * 0.35
      const x = Math.cos(angle) * ring
      const z = Math.sin(angle) * ring
      if (z < -0.25) continue
      const lift = 1 + swell(x, y, z)
      const light = 0.35 + 0.65 * Math.max(0, -0.45 * x + 0.5 * y + 0.7 * z)
      this.dot(
        center.x + x * radius * lift,
        center.y - y * radius * lift,
        0.8 + 0.9 * Math.max(z, 0) + (lift - 1) * 5,
        light * ease(-0.25, 0.25, z)
      )
    }
  }

  flush() {
    const { context } = this
    for (const tone of ["main", "warm"] as const) {
      context.fillStyle = this.colors[tone]
      this.groups[tone].forEach((dots, step) => {
        if (!dots.length) return
        context.globalAlpha = (step + 1) / ALPHA_STEPS
        context.beginPath()
        for (let i = 0; i < dots.length; i += 3) {
          context.moveTo(dots[i] + dots[i + 2], dots[i + 1])
          context.arc(dots[i], dots[i + 1], dots[i + 2], 0, TAU)
        }
        context.fill()
        dots.length = 0
      })
    }
    context.globalAlpha = 1
  }
}
