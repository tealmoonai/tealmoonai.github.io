import { trackPointer } from "@/lib/track-pointer"

type Statement = { title: string; description: string }

/** Ruled rows: a heading on the left, its explanation on the right. */
export function StatementList({ items }: { items: Statement[] }) {
  return (
    <dl className="border-t">
      {items.map((item) => (
        <div key={item.title} className="rise border-b">
          <div
            onPointerMove={trackPointer}
            className="group spotlight grid grid-cols-1 gap-x-12 gap-y-1.5 py-6 md:grid-cols-[1fr_1.4fr] md:items-baseline lg:py-7"
          >
            <dt className="flex items-baseline title-item font-medium">
              <span
                aria-hidden="true"
                className="mr-0 size-2.5 w-0 scale-0 rounded-full bg-moon transition-all duration-300 group-hover:mr-3 group-hover:w-2.5 group-hover:scale-100"
              />
              {item.title}
            </dt>
            <dd className="max-w-prose text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
              {item.description}
            </dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
