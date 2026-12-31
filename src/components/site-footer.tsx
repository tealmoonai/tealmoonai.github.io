import type { ReactNode } from "react"
import { Link } from "react-router"

import { MoonMark } from "@/components/moon-mark"
import { MoonCanvas } from "@/components/moon-scene/moon-canvas"
import { ParticleCanvas } from "@/components/particle-scene/particle-canvas"
import { shootingStarScene } from "@/components/particle-scene/particle-scenes"
import { contactEmail, externalLinks, legalNav, mainNav } from "@/content/site"

const linkClass =
  "inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground"

function FooterColumn({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <h2 className="font-sans text-sm font-medium tracking-normal">{title}</h2>
      <ul className="mt-2">{children}</ul>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-clip border-t bg-[radial-gradient(44rem_22rem_at_50%_24%,var(--sky),transparent_74%)]">
      <div className="absolute inset-0 -z-10">
        <MoonCanvas layout="footer" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-linear-to-t from-background from-50% to-transparent"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 [--moon:var(--star)]">
        <ParticleCanvas scene={shootingStarScene} />
      </div>
      <div className="shell grid grid-cols-2 gap-10 pt-72 pb-10 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 flex items-start gap-4 md:col-span-1">
          <MoonMark className="size-11 shrink-0" />
          <div>
            <p className="title-item font-medium">TealMoon AI</p>
            <a href={`mailto:${contactEmail}`} className={linkClass}>
              {contactEmail}
            </a>
          </div>
        </div>
        <FooterColumn title="Company">
          {mainNav.map((item) => (
            <li key={item.to}>
              <Link viewTransition to={item.to} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
        <FooterColumn title="Find us">
          <li>
            <a
              href={externalLinks.huggingFace}
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              Hugging Face
            </a>
          </li>
          <li>
            <a
              href={externalLinks.github}
              target="_blank"
              rel="noopener"
              className={linkClass}
            >
              GitHub
            </a>
          </li>
        </FooterColumn>
        <FooterColumn title="Legal">
          {legalNav.map((item) => (
            <li key={item.to}>
              <Link viewTransition to={item.to} className={linkClass}>
                {item.label}
              </Link>
            </li>
          ))}
        </FooterColumn>
      </div>
      <div className="shell pb-8 text-sm text-muted-foreground">
        © 2026 TealMoon AI
      </div>
    </footer>
  )
}
