export type ModelStatus =
  "Released" | "Launching soon" | "In development" | "Exploring"

export type RoadmapItem = {
  name: string
  status: ModelStatus
  description: string
}

/** What comes after Wind F1. Goals, not released products. */
export const roadmap: RoadmapItem[] = [
  {
    name: "TealMoon Chat",
    status: "Launching soon",
    description:
      "A free chat app at chat.tealmoonai.com, starting with the models we have already released.",
  },
  {
    name: "More Wind models",
    status: "In development",
    description:
      "Further versions of the Wind family, improved using feedback from people who use them.",
  },
  {
    name: "Reasoning models",
    status: "In development",
    description:
      "Models trained to think through harder problems such as math, logic and planning before they answer.",
  },
  {
    name: "Vision and medical imaging",
    status: "Exploring",
    description:
      "Research toward image models, including X-ray support tools. Any such work would be for research and assistance, not diagnosis.",
  },
  {
    name: "Local-language models",
    status: "Exploring",
    description: "Models that serve people in their own languages.",
  },
]

/** From the model page on Hugging Face. */
export const windF1Specs = [
  { label: "Size", value: "8B parameters" },
  { label: "Base model", value: "Qwen3-8B Base" },
  { label: "Format", value: "LoRA adapter, rank 32" },
  { label: "Language", value: "English" },
]

export const windF1Training = [
  {
    name: "Qwen3-8B Base",
    description: "A strong open base model, loaded in 4-bit.",
  },
  {
    name: "Supervised fine-tuning",
    description:
      "Multi-turn chat examples from OpenHermes 2.5 and OpenAssistant.",
  },
  {
    name: "Preference tuning",
    description:
      "157 DPO steps on 2,500 preference pairs that favor direct answers over wordy ones.",
  },
  {
    name: "Wind F1 8B Crisp",
    description: "Published on Hugging Face as a LoRA adapter.",
  },
]
