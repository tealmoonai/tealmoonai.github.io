import {
  BufferAttribute,
  BufferGeometry,
  CustomBlending,
  Mesh,
  OneFactor,
  OneMinusSrcAlphaFactor,
  PerspectiveCamera,
  Points,
  Ray,
  Scene,
  ShaderMaterial,
  Sphere,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three"

import {
  orbitVertex,
  pointFragment,
  shellVertex,
  starVertex,
  surfaceFragment,
  surfaceVertex,
  waterVertex,
} from "./moon-shaders"

const MOON_Z = -2
const WATER_Y = -2
const CAMERA_Z = 10
const CAMERA_Y = -0.2
const FIELD_OF_VIEW = 40
const INTRO_SECONDS = 2.6
/** Seconds between the pulses the moon sends out by itself. */
const PULSE_EVERY = 6.5

function pointsGeometry(positions: Float32Array) {
  const seeds = new Float32Array(positions.length / 3)
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random()

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  geometry.setAttribute("aSeed", new BufferAttribute(seeds, 1))
  return geometry
}

function fillPoints(count: number, point: (i: number) => number[]) {
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) positions.set(point(i), i * 3)
  return positions
}

const spread = (size: number) => (Math.random() - 0.5) * size

/** Even cover of a unit sphere, jittered so no spiral pattern shows. */
const spherePoints = (count: number) =>
  fillPoints(count, (i) => {
    const y = 1 - (2 * (i + Math.random())) / count
    const angle = Math.PI * (3 - Math.sqrt(5)) * i + spread(0.12)
    const radius = Math.sqrt(1 - y * y)
    return [Math.cos(angle) * radius, y, Math.sin(angle) * radius]
  })

const waterPoints = (count: number) =>
  fillPoints(count, () => [spread(34), WATER_Y, 8.5 - Math.random() * 24])

const starPoints = (count: number) =>
  fillPoints(count, () => [spread(60), Math.random() * 20, -24])

/** Angle around the moon, then radius and height within the stream. */
const orbitPoints = (count: number) =>
  fillPoints(count, () => [
    Math.random() * Math.PI * 2,
    spread(1) + spread(1),
    spread(1) + spread(1),
  ])

/**
 * Where the moon sits. `hero` and `page` open a page and set as it scrolls
 * away; `footer` closes a page and rises as it comes into view.
 */
export type MoonLayout = "hero" | "page" | "footer"

type Placement = {
  /** Largest radius, and the radius as a share of the visible half width. */
  scale: number
  share: number
  y: number
  /** How far the view moves, as shares of the canvas size. */
  right: number
  up: number
}

const placements: Record<MoonLayout, { wide: Placement; narrow: Placement }> = {
  hero: {
    wide: { scale: 2.45, share: 0.36, y: 1.05, right: 0.24, up: 0 },
    narrow: { scale: 1.75, share: 0.6, y: 1.9, right: 0, up: 0 },
  },
  page: {
    wide: { scale: 2.35, share: 0.36, y: 0.95, right: 0.27, up: -0.04 },
    narrow: { scale: 1.5, share: 0.4, y: 0.6, right: 0.24, up: 0.06 },
  },
  footer: {
    wide: { scale: 1.75, share: 0.36, y: 0.5, right: 0, up: 0.2 },
    narrow: { scale: 1.2, share: 0.5, y: 0, right: 0, up: 0.3 },
  },
}

export type MoonScene = {
  setVisible: (visible: boolean) => void
  setDay: (day: boolean) => void
  dispose: () => void
}

/**
 * Draws the logo as a living scene: a banded moon over water. With `still` it
 * draws one frame and only redraws when the size or theme changes.
 */
export function createMoonScene(
  canvas: HTMLCanvasElement,
  { still, day, layout }: { still: boolean; day: boolean; layout: MoonLayout }
): MoonScene {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  const pixelRatio = Math.min(window.devicePixelRatio, 1.75)
  renderer.setPixelRatio(pixelRatio)

  const scene = new Scene()
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 60)

  // Every material shares these, so one update reaches all of them.
  const uniforms = {
    uTime: { value: 0 },
    uIntro: { value: still ? 1 : 0 },
    uDay: { value: day ? 1 : 0 },
    uPixelRatio: { value: pixelRatio },
    uScale: { value: 1 },
    uSpread: { value: 1 },
    uWater: { value: WATER_Y + 0.12 },
    uMoon: { value: new Vector3(0, 1, MOON_Z) },
    uPointer: { value: new Vector3(99, 99, 0) },
    uPointerPower: { value: 0 },
    uPulseAge: { value: 9 },
    uPulseOrigin: { value: new Vector3(0, 0, 1) },
  }

  const material = (
    vertexShader: string,
    fragmentShader: string,
    depthWrite: boolean
  ) =>
    new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite,
      // The shaders write colors already multiplied by their alpha.
      blending: CustomBlending,
      blendSrc: OneFactor,
      blendDst: OneMinusSrcAlphaFactor,
    })

  const points = (positions: Float32Array, vertexShader: string) =>
    new Points(
      pointsGeometry(positions),
      material(vertexShader, pointFragment, false)
    )

  const compact = window.innerWidth < 768 || layout !== "hero"
  const surface = new Mesh(
    new SphereGeometry(1, 96, 96),
    material(surfaceVertex, surfaceFragment, true)
  )
  const shell = points(spherePoints(compact ? 13000 : 28000), shellVertex)
  const orbit = points(orbitPoints(compact ? 1400 : 3200), orbitVertex)
  const water = points(waterPoints(compact ? 13000 : 34000), waterVertex)
  const stars = points(starPoints(compact ? 160 : 380), starVertex)

  // The surface goes first, so its depth hides the points behind it.
  const objects = [surface, stars, water, shell, orbit]
  objects.forEach((object, index) => {
    object.renderOrder = index
    // The shaders move points, so the computed bounds would be wrong.
    object.frustumCulled = false
    scene.add(object)
  })

  const lookAt = new Vector3(0, 0.6, MOON_Z)
  const pointerTarget = new Vector3(99, 99, 0)
  const pointerNdc = { x: 0, y: 0 }
  const pulseRay = new Ray()
  const moonSphere = new Sphere()
  const pulseHit = new Vector3()
  let pointerActive = false
  let moonY = 1
  let sunk = layout === "footer" && !still ? 1 : 0
  let dayTarget = uniforms.uDay.value
  let nextPulse = INTRO_SECONDS + 0.6
  let frame = 0
  let visible = true
  let last = 0
  let intro = still ? 1 : 0

  function placeCamera(x: number, y: number) {
    camera.position.set(x, y, CAMERA_Z)
    camera.lookAt(lookAt)
  }

  /** The moon sets into the water as the page scrolls. */
  function placeMoon() {
    const moon = uniforms.uMoon.value
    const depth = moonY - WATER_Y + uniforms.uScale.value * 0.4
    moon.y = moonY - sunk * depth
    for (const object of [surface, shell, orbit]) object.position.copy(moon)
  }

  /** 0 while the moon is up, 1 once it has set. */
  function scrolledShare() {
    const box = canvas.getBoundingClientRect()
    const share =
      layout === "footer"
        ? 1 - (window.innerHeight - box.top) / box.height
        : -box.top / box.height
    return Math.min(Math.max(share, 0), 1)
  }

  function render() {
    renderer.render(scene, camera)
  }

  function resize() {
    const width = canvas.clientWidth
    const height = canvas.clientHeight
    if (!width || !height) return

    renderer.setSize(width, height, false)
    camera.aspect = width / height

    const halfHeight =
      Math.tan((FIELD_OF_VIEW * Math.PI) / 360) * (CAMERA_Z - MOON_Z)
    const halfWidth = halfHeight * camera.aspect
    const placement = placements[layout][width >= 1024 ? "wide" : "narrow"]
    const scale = Math.min(placement.scale, halfWidth * placement.share)

    // Moving the view, not the moon, keeps the moon round on wide screens.
    camera.setViewOffset(
      width,
      height,
      -placement.right * width,
      placement.up * height,
      width,
      height
    )
    uniforms.uScale.value = scale
    uniforms.uSpread.value = Math.max(1, halfWidth / 6)
    moonY = placement.y
    surface.scale.setScalar(scale)
    placeMoon()
    placeCamera(camera.position.x, camera.position.y)
    render()
  }

  function pointerRay() {
    pulseRay.origin.copy(camera.position)
    pulseRay.direction
      .set(pointerNdc.x, pointerNdc.y, 0.5)
      .unproject(camera)
      .sub(camera.position)
      .normalize()
    return pulseRay
  }

  function sendPulse(x: number, y: number, z: number) {
    uniforms.uPulseOrigin.value.set(x, y, z).normalize()
    uniforms.uPulseAge.value = 0
    nextPulse = PULSE_EVERY
  }

  function updatePointer(delta: number) {
    if (pointerActive) {
      // Where the pointer meets the plane at the front of the moon.
      const { origin, direction } = pointerRay()
      const plane = MOON_Z + uniforms.uScale.value * 0.7
      pointerTarget
        .copy(direction)
        .multiplyScalar((plane - origin.z) / direction.z)
        .add(origin)
      uniforms.uPointer.value.lerp(pointerTarget, 1 - Math.exp(-delta * 9))
    }
    const power = uniforms.uPointerPower
    power.value +=
      ((pointerActive ? 1 : 0) - power.value) * (1 - Math.exp(-delta * 4))
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    const delta = Math.min((now - last) / 1000, 0.05)
    last = now

    intro = Math.min(intro + delta / INTRO_SECONDS, 1)
    uniforms.uIntro.value = intro
    uniforms.uTime.value += delta
    uniforms.uPulseAge.value += delta
    uniforms.uDay.value +=
      (dayTarget - uniforms.uDay.value) * (1 - Math.exp(-delta * 6))
    nextPulse -= delta
    if (nextPulse <= 0) {
      sendPulse(spread(1.6), spread(1.2) + 0.3, 0.8)
    }
    updatePointer(delta)

    sunk += (scrolledShare() - sunk) * (1 - Math.exp(-delta * 6))
    placeMoon()

    const ease = 1 - Math.exp(-delta * 2.5)
    placeCamera(
      camera.position.x + (pointerNdc.x * 0.5 - camera.position.x) * ease,
      camera.position.y +
        (CAMERA_Y + pointerNdc.y * 0.25 - camera.position.y) * ease
    )
    render()
  }

  function updateLoop() {
    cancelAnimationFrame(frame)
    if (still || !visible || document.hidden) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function readPointer(event: PointerEvent) {
    const box = canvas.getBoundingClientRect()
    pointerNdc.x = ((event.clientX - box.left) / box.width) * 2 - 1
    pointerNdc.y = 1 - ((event.clientY - box.top) / box.height) * 2
    return Math.abs(pointerNdc.y) <= 1
  }

  function onPointerMove(event: PointerEvent) {
    if (event.pointerType !== "touch") pointerActive = readPointer(event)
  }

  function onPointerDown(event: PointerEvent) {
    if (!readPointer(event)) return
    moonSphere.set(uniforms.uMoon.value, uniforms.uScale.value)
    if (!pointerRay().intersectSphere(moonSphere, pulseHit)) return
    pulseHit.sub(moonSphere.center)
    sendPulse(pulseHit.x, pulseHit.y, pulseHit.z)
  }

  function onPointerLeave() {
    pointerActive = false
  }

  placeCamera(0, CAMERA_Y)
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas)
  document.addEventListener("visibilitychange", updateLoop)
  if (!still) {
    window.addEventListener("pointermove", onPointerMove, { passive: true })
    window.addEventListener("pointerdown", onPointerDown, { passive: true })
    document.documentElement.addEventListener("pointerleave", onPointerLeave)
  }
  resize()
  updateLoop()

  return {
    setVisible(next) {
      if (next === visible) return
      visible = next
      updateLoop()
    },
    setDay(next) {
      dayTarget = next ? 1 : 0
      if (still) {
        uniforms.uDay.value = dayTarget
        render()
      }
    },
    dispose() {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      document.removeEventListener("visibilitychange", updateLoop)
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerdown", onPointerDown)
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave
      )
      for (const object of objects) {
        object.geometry.dispose()
        object.material.dispose()
      }
      renderer.dispose()
    },
  }
}
