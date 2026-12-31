type OnThisPageProps = {
  label?: string
  items: { id: string; title: string }[]
}

/** Section links that stay beside a long page. Hidden on small screens. */
export function OnThisPage({ label = "On this page", items }: OnThisPageProps) {
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="sticky top-24 border-l">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="-ml-px block border-l border-transparent py-1.5 pl-5 text-sm text-muted-foreground transition-colors hover:border-moon hover:text-foreground"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
