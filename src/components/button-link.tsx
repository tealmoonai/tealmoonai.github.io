import type { ComponentProps } from "react"
import { Link } from "react-router"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ButtonLinkProps = Omit<
  ComponentProps<typeof Button>,
  "render" | "nativeButton" | "className"
> & { className?: string } & (
    { to: string; href?: never } | { href: string; to?: never }
  )

/** A button that navigates: `to` for pages here, `href` for anything else. */
export function ButtonLink({
  to,
  href,
  size = "xl",
  className,
  ...props
}: ButtonLinkProps) {
  const newTab = href?.startsWith("http")
    ? { target: "_blank", rel: "noopener" }
    : {}

  return (
    <Button
      size={size}
      nativeButton={false}
      render={
        to ? <Link to={to} viewTransition /> : <a href={href} {...newTab} />
      }
      className={cn(
        "rounded-full duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-moon/25",
        className
      )}
      {...props}
    />
  )
}
