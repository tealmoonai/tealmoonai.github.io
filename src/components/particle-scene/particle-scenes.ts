import { curve, ease, random, type ParticlePainter } from "./particle-painter"

/** Scenes draw on a 480 by 320 stage. `pointer` runs from -0.5 to 0.5. */
export type SceneFrame = {
  painter: ParticlePainter
  time: number
  pointer: { x: number; y: number }
  /** What the canvas shows, which can reach past the stage. */
  view: { left: number; top: number; right: number; bottom: number }
}

export type Scene = (frame: SceneFrame) => void

const TAU = Math.PI * 2

/** Noise on the left is tuned into clean waves on the right. */
export const fineTuneScene: Scene = ({ painter, time, pointer }) => {
  const tuner = 230 + pointer.x * 120
  const wave = (x: number, strand: number) =>
    160 +
    Math.sin(x * 0.026 - time * 1.5 + strand * 0.5) * (52 - strand * 9) +
    (strand - 1) * 13

  for (let i = 0; i < 620; i++) {
    const strand = i % 3
    const x = 14 + ((random(i) + time * 0.035) % 1) * 452
    const noise = 1 - ease(tuner - 130, tuner + 25, x)
    const wander =
      (random(i + 900) - 0.5) * 150 + Math.sin(time * 2.2 + i * 1.7) * 16
    const edge = ease(10, 60, x) * (1 - ease(420, 468, x))
    painter.dot(
      x,
      wave(x, strand) + wander * noise,
      1 + random(i + 40) * 1.1 + (1 - noise) * 0.4,
      edge * (0.4 + 0.6 * (1 - noise) * (1 - strand * 0.25)),
      noise > 0.55 && i % 2 ? "warm" : "main"
    )
  }

  const y = wave(tuner, 0)
  painter.line(
    { x: tuner, y: 40 },
    { x: tuner, y: 160 },
    { x: tuner, y: 280 },
    0.3
  )
  for (let i = 0; i < 26; i++) {
    const angle = (i / 26) * TAU + time
    painter.dot(
      tuner + Math.cos(angle) * 15,
      y + Math.sin(angle) * 15,
      1.3,
      0.8
    )
  }
  painter.dot(tuner, y, 5.5, 1, "warm")
}

const places = [
  { x: 62, y: 66 },
  { x: 40, y: 206 },
  { x: 142, y: 286 },
  { x: 352, y: 282 },
  { x: 442, y: 190 },
  { x: 402, y: 58 },
]

/** Packets leave the moon for people everywhere. */
export const publishScene: Scene = ({ painter, time, pointer }) => {
  const center = { x: 240 + pointer.x * 24, y: 158 + pointer.y * 24 }
  const cycle = 3.4

  places.forEach((base, i) => {
    const place = {
      x: base.x - pointer.x * 20,
      y: base.y - pointer.y * 20 + Math.sin(time * 1.1 + i) * 5,
    }
    const bend = {
      x: (center.x + place.x) / 2 + (place.y - center.y) * 0.35,
      y: (center.y + place.y) / 2 - (place.x - center.x) * 0.35,
    }
    painter.line(center, bend, place, 0.16)

    const progress = ((time + i * 0.57) % cycle) / cycle
    for (let k = 0; k < 16; k++) {
      const t = ease(0, 0.7, progress) - k * 0.017
      if (t <= 0.16 || t >= 1) continue
      const point = curve(center, bend, place, t)
      painter.dot(point.x, point.y, 3 - k * 0.14, 1 - k * 0.06, "warm")
    }

    const arrived = ease(0.66, 0.74, progress) * (1 - ease(0.74, 1, progress))
    for (let k = 0; k < 18; k++) {
      const angle = (k / 18) * TAU + time * 0.4
      const radius = 10 + ease(0.66, 1, progress) * 12
      painter.dot(
        place.x + Math.cos(angle) * radius,
        place.y + Math.sin(angle) * radius,
        1.2,
        0.35 + arrived * 0.65
      )
    }
    painter.dot(place.x, place.y, 4.5 + arrived * 2.5, 1)
  })

  painter.moon(center, 66, time, 620)
}

/** The model runs on your own machine, and its data stays inside. */
export const localScene: Scene = ({ painter, time, pointer }) => {
  painter.box(92, 46, 296, 190, 14, { fill: 0.08, stroke: 0.75 })
  painter.box(58, 250, 364, 12, 6, { fill: 0.75 })

  const center = { x: 240 + pointer.x * 30, y: 141 + pointer.y * 20 }
  // Dots travel out, touch the edge of the screen and turn back.
  const bounce = (value: number) => Math.abs((((value % 2) + 2) % 2) - 1)
  for (let i = 0; i < 90; i++) {
    const x =
      104 + bounce(random(i) * 2 + time * (0.05 + random(i + 7) * 0.09)) * 272
    const y =
      58 +
      bounce(random(i + 50) * 2 + time * (0.06 + random(i + 3) * 0.1)) * 166
    const near = Math.min(x - 104, 376 - x, y - 58, 224 - y)
    painter.dot(
      x,
      y,
      1.5,
      0.35 + 0.65 * (1 - ease(0, 14, near)),
      i % 4 ? "main" : "warm"
    )
  }

  const beat = (time * 0.45) % 1
  painter.moon(center, 54, time, 520, (x, y) => {
    const ring = Math.hypot(x, y) - beat * 1.3
    return Math.exp(-ring * ring * 60) * 0.16 * (1 - beat)
  })
}

const answer = [226, 252, 204, 118]

/** A question goes up, and an answer is written dot by dot. */
export const chatScene: Scene = ({ painter, time, pointer }) => {
  const cycle = 7
  const t = time % cycle
  const leave = 1 - ease(6.3, 6.9, t)
  const shiftX = pointer.x * 14
  const shiftY = pointer.y * 14

  const asked = ease(0, 0.5, t) * leave
  painter.box(238 + shiftX, 44 + shiftY + (1 - asked) * 18, 186, 52, 26, {
    fill: 0.85 * asked,
  })
  const { context } = painter
  context.globalCompositeOperation = "destination-out"
  for (let i = 0; i < 3; i++) {
    const hop = Math.max(0, Math.sin(time * 5 - i * 0.7)) * 6
    context.globalAlpha = asked
    context.beginPath()
    context.arc(
      311 + i * 20 + shiftX,
      70 + shiftY - hop + (1 - asked) * 18,
      5,
      0,
      TAU
    )
    context.fill()
  }
  context.globalCompositeOperation = "source-over"

  const replied = ease(0.8, 1.3, t) * leave
  painter.box(98 - shiftX, 122 - shiftY + (1 - replied) * 18, 300, 152, 26, {
    fill: 0.07 * replied,
    stroke: 0.7 * replied,
  })

  const moon = { x: 56 - shiftX, y: 246 - shiftY }
  const written = Math.max(0, t - 1.4) * 235
  let before = 0
  let pen = moon
  answer.forEach((length, row) => {
    const y = 152 + row * 28 - shiftY
    const done = Math.min(Math.max(written - before, 0), length)
    for (let x = 0; x < done; x += 5.5) {
      const fresh = 1 - ease(0, 46, done - x)
      const jitter =
        fresh * (random(x + row * 91 + Math.floor(time * 20)) - 0.5) * 16
      const word = random(Math.floor(x / 5.5) + row * 40) > 0.14
      if (word)
        painter.dot(
          122 + x - shiftX,
          y + jitter,
          1.9,
          0.9 * leave,
          fresh > 0.4 ? "warm" : "main"
        )
    }
    if (done > 0 && done < length) pen = { x: 122 + done - shiftX, y }
    before += length
  })
  if (pen !== moon) {
    const bend = { x: moon.x + 10, y: pen.y - 10 }
    for (let i = 0; i < 22; i++) {
      const point = curve(moon, bend, pen, (i / 22 + time * 0.9) % 1)
      painter.dot(point.x, point.y, 1.6, 0.75, "warm")
    }
  }
  painter.moon(moon, 27, time * 1.6, 210)
}

/** Your documents flow into a model of your own. */
export const customScene: Scene = ({ painter, time, pointer }) => {
  const center = { x: 344 + pointer.x * 22, y: 160 + pointer.y * 22 }

  for (let i = 0; i < 3; i++) {
    const x = 48 - pointer.x * 14
    const y = 34 + i * 90 - pointer.y * 14 + Math.sin(time * 1.2 + i * 1.4) * 4
    painter.box(x, y, 84, 70, 10, { fill: 0.08, stroke: 0.75 })
    const start = { x: x + 84, y: y + 35 }
    const bend = { x: 214, y: y + 35 }

    for (let row = 0; row < 4; row++) {
      for (let k = 0; k < 11 - (row % 3) * 2; k++) {
        const lit = (k / 11 + row * 0.25 + i * 0.3 - time * 0.4) % 1
        painter.dot(
          x + 14 + k * 5.6,
          y + 16 + row * 13,
          1.6,
          (lit + 1) % 1 > 0.75 ? 1 : 0.4
        )
      }
    }
    for (let k = 0; k < 54; k++) {
      const t = (random(k + i * 70) + time * (0.14 + random(k + 9) * 0.07)) % 1
      const point = curve(start, bend, center, t)
      const spread = Math.sin(t * Math.PI) * 13 * (random(k + i * 31) - 0.5)
      painter.dot(
        point.x,
        point.y + spread,
        1.2 + random(k) * 1.1,
        ease(0, 0.1, t) * (1 - ease(0.72, 0.84, t)),
        k % 3 ? "main" : "warm"
      )
    }
  }

  painter.moon(center, 82, time, 860, (x, y) => {
    const pull = Math.max(0, -x - 0.45)
    return pull * 0.16 * (0.6 + 0.4 * Math.sin(time * 5 + y * 9))
  })
}

/**
 * A large, calm moon with a thin ring of dust. Made for a square canvas, which
 * shows 80 units more above and below the usual stage.
 */
export const driftingMoonScene: Scene = ({ painter, time }) => {
  const center = { x: 240, y: 160 }
  const beat = (time * 0.16) % 1

  for (let i = 0; i < 260; i++) {
    const angle = random(i) * TAU + time * 0.16
    const radius = 214 + (random(i + 77) - 0.5) * 22
    const x = Math.cos(angle) * radius
    const depth = Math.sin(angle)
    const y = depth * radius * 0.24 - x * 0.36
    // Dots behind the moon are hidden by it.
    if (depth < 0 && Math.hypot(x, y) < 178) continue
    painter.dot(
      center.x + x,
      center.y + y,
      1 + (depth + 1) * 0.5,
      0.35 + (depth + 1) * 0.3,
      i % 6 ? "main" : "warm"
    )
  }

  painter.moon(center, 172, time * 0.45, 1500, (x, y) => {
    const ring = Math.hypot(x, y) - beat * 1.25
    return Math.exp(-ring * ring * 70) * 0.08 * (1 - beat)
  })
}

/** Streams of data settle into orbit around a large moon. */
export const orbitScene: Scene = ({ painter, time, pointer }) => {
  const center = { x: 292 + pointer.x * 26, y: 160 + pointer.y * 26 }
  const beat = (time * 0.28) % 1

  for (let i = 0; i < 420; i++) {
    const lane = i % 3
    const angle = random(i) * TAU + time * (0.5 - lane * 0.11)
    const radius = 146 + lane * 20 + (random(i + 77) - 0.5) * 9
    const x = Math.cos(angle) * radius
    const depth = Math.sin(angle)
    const y = depth * radius * 0.27 - x * 0.3
    // Dots behind the moon are hidden by it.
    if (depth < 0 && Math.hypot(x, y) < 104) continue
    painter.dot(
      center.x + x,
      center.y + y,
      1.1 + (depth + 1) * 0.7,
      0.3 + (depth + 1) * 0.35,
      i % 7 ? "main" : "warm"
    )
  }
  for (let i = 0; i < 90; i++) {
    const t = (random(i + 5) + time * 0.1) % 1
    const from = { x: -40, y: 30 + random(i + 60) * 260 }
    const point = curve(
      from,
      { x: 120, y: from.y },
      { x: center.x - 96, y: center.y },
      t
    )
    painter.dot(
      point.x,
      point.y,
      1.6,
      ease(0.1, 0.45, t) * (1 - ease(0.85, 1, t)) * 0.8
    )
  }

  painter.moon(center, 100, time, 1050, (x, y) => {
    const ring = Math.hypot(x, y) - beat * 1.25
    return Math.exp(-ring * ring * 70) * 0.13 * (1 - beat)
  })
}

/** A star falls from the top right corner to the bottom left and sheds glowing dust. */
export const shootingStarScene: Scene = ({ painter, time, view }) => {
  const width = view.right - view.left
  const height = view.bottom - view.top

  for (let i = 0; i < 46; i++) {
    painter.dot(
      view.left + random(i + 300) * width,
      view.top + random(i + 400) * height * 0.6,
      0.5 + random(i + 500) * 0.6,
      0.25 + 0.45 * Math.sin(time * (0.6 + random(i)) + i) ** 2
    )
  }

  const cycle = 7
  const fall = 2.4
  const t = time % cycle
  const turn = Math.floor(time / cycle)
  // Corner to corner, each star on a slightly different path.
  const from = { x: view.right + 12, y: view.top + random(turn) * height * 0.1 }
  const to = {
    x: view.left - 12,
    y: view.bottom - random(turn + 40) * height * 0.1,
  }
  const at = (seconds: number) => {
    const p = seconds / fall
    return {
      x: from.x + (to.x - from.x) * p,
      y: from.y + (to.y - from.y) * p * (0.8 + 0.2 * p),
    }
  }

  // Runs a little longer than the fall, so the tail leaves the screen too.
  if (t < fall + 0.5) {
    for (let i = 0; i < 110; i++) {
      const behind = t - i * 0.0045
      if (behind < 0) break
      const point = at(behind)
      const fade = 1 - i / 110
      painter.dot(point.x, point.y, 0.4 + 2 * fade * fade, fade)
    }
    const head = at(t)
    painter.dot(head.x, head.y, 2.9, 1)
  }

  // Dust left along the path, drifting down as it goes out.
  for (let i = 0; i < 220; i++) {
    const born = random(i + 600) * fall * 0.95
    const age = t - born
    const life = 0.7 + random(i + 700) * 1.6
    if (age < 0 || age > life) continue
    const point = at(born)
    painter.dot(
      point.x + (random(i + 800) - 0.3) * 16 * age,
      point.y + (random(i + 900) - 0.5) * 14 * age + 7 * age * age,
      0.5 + random(i + 50) * 0.9,
      (1 - age / life) * 0.9
    )
  }
}
