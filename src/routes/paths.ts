/** They end in a slash because that is the address GitHub Pages serves. */
export const paths = {
  home: "/",
  about: "/about/",
  mission: "/mission/",
  models: "/models/",
  custom: "/custom/",
  blog: "/blog/",
  privacy: "/privacy/",
  terms: "/terms/",
} as const

export type SitePath = (typeof paths)[keyof typeof paths]
