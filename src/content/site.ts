import { paths } from "@/routes/paths"

export const contactEmail = "contact@tealmoonai.com"

export const externalLinks = {
  huggingFace: "https://huggingface.co/tealmoon",
  windF1: "https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora",
  github: "https://github.com/tealmoonai",
}

export const mainNav = [
  { label: "About", to: paths.about },
  { label: "Mission", to: paths.mission },
  { label: "Models", to: paths.models },
  { label: "Custom AI", to: paths.custom },
  { label: "Blog", to: paths.blog },
]

export const legalNav = [
  { label: "Privacy", to: paths.privacy },
  { label: "Terms", to: paths.terms },
]
