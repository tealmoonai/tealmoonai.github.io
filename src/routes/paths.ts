export const paths = {
  home: "/",
  about: "/about",
  mission: "/mission",
  models: "/models",
  custom: "/custom",
  privacy: "/privacy",
  terms: "/terms",
} as const

export type SitePath = (typeof paths)[keyof typeof paths]
