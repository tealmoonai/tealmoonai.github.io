import { useId } from "react"

/** Top and height of each visible band of the logo. */
const bands = [
  [0, 257],
  [267, 14],
  [291, 10],
  [311, 9],
  [328, 6],
  [342, 3],
]

/** The TealMoon logo as SVG: a moon setting into calm water. */
export function MoonMark({ className }: { className?: string }) {
  const id = useId()

  return (
    <svg viewBox="0 0 344 344" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.2" stopColor="#3f9d92" />
          <stop offset="0.85" stopColor="#83dccf" />
        </linearGradient>
        <clipPath id={`${id}-bands`}>
          {bands.map(([y, height]) => (
            <rect key={y} y={y} width="344" height={height} />
          ))}
        </clipPath>
      </defs>
      <circle
        cx="172"
        cy="172"
        r="172"
        fill={`url(#${id}-fill)`}
        clipPath={`url(#${id}-bands)`}
      />
    </svg>
  )
}
