import type { SitePath } from "./paths.ts"

export type PageMeta = { title: string; description: string }

/**
 * Titles and descriptions, used in the browser and by the build. Blog posts
 * bring their own.
 */
export const pageMeta: Record<SitePath, PageMeta> = {
  "/": {
    title: "TealMoon AI: practical AI models, built openly",
    description:
      "TealMoon AI is an independent startup fine-tuning and publishing language models that people can run, study and build on.",
  },
  "/about/": {
    title: "About us and our founders | TealMoon AI",
    description:
      "TealMoon AI is an early-stage startup building AI in the open. Meet the founders and find us online.",
  },
  "/mission/": {
    title: "Our mission: open, useful AI | TealMoon AI",
    description:
      "Make capable AI easier to use, inspect and own: open by default, useful before flashy, and within reach.",
  },
  "/models/": {
    title: "Wind F1 8B and open language models | TealMoon AI",
    description:
      "Wind F1 8B Crisp, our first released language model, plus what we are developing and exploring next.",
  },
  "/custom/": {
    title: "Custom AI fine-tuned on your data | TealMoon AI",
    description:
      "A model that knows your domain, fine-tuned on your own documents, support history or code, and kept private to you.",
  },
  "/blog/": {
    title: "Blog: fine-tuning and running open models | TealMoon AI",
    description:
      "Plain guides to fine-tuning, LoRA, training data, evaluation and running open language models on your own hardware.",
  },
  "/privacy/": {
    title: "Privacy policy | TealMoon AI",
    description:
      "How TealMoon AI handles information on tealmoonai.com, in TealMoon Chat and in custom projects.",
  },
  "/terms/": {
    title: "Terms of use | TealMoon AI",
    description: "The terms for using tealmoonai.com and TealMoon AI models.",
  },
}

export const notFoundMeta: PageMeta = {
  title: "Page not found | TealMoon AI",
  description: "This page does not exist.",
}
