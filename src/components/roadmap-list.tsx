import { StatusLabel } from "@/components/status-label"
import { roadmap } from "@/content/models"
import { trackPointer } from "@/lib/track-pointer"

export function RoadmapList() {
  return (
    <ul className="border-t">
      {roadmap.map((item) => (
        <li key={item.name} className="rise border-b">
          <div
            onPointerMove={trackPointer}
            className="group spotlight grid grid-cols-1 gap-x-8 gap-y-1.5 py-5 md:grid-cols-[9.5rem_1fr_1.5fr] md:items-baseline"
          >
            <StatusLabel status={item.status} />
            <h3 className="title-item transition-transform duration-300 group-hover:translate-x-1.5">
              {item.name}
            </h3>
            <p className="max-w-prose text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
