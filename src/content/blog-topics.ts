/** Blog topics, in the order they appear on the blog page. */
export const blogTopics = [
  {
    id: "fine-tuning",
    title: "Fine-tuning basics",
    description:
      "What fine-tuning does, when it helps, and when something simpler will do.",
  },
  {
    id: "lora",
    title: "LoRA and adapters",
    description: "Small files that change how a large model behaves.",
  },
  {
    id: "training",
    title: "Training in practice",
    description: "Settings, memory and the problems you will actually meet.",
  },
  {
    id: "preference-tuning",
    title: "Preference tuning",
    description: "Teaching a model which of two good answers is better.",
  },
  {
    id: "data",
    title: "Training data",
    description: "Collecting, cleaning and checking the examples.",
  },
  {
    id: "local-ai",
    title: "Running models locally",
    description: "Memory, formats and tools for using your own hardware.",
  },
  {
    id: "using-models",
    title: "Using models well",
    description: "Tokens, sampling, prompts and output you can rely on.",
  },
  {
    id: "evaluation",
    title: "Evaluation",
    description: "Finding out whether a model is better, not just different.",
  },
  {
    id: "open-models",
    title: "Open models",
    description: "Licenses, model cards, publishing and types of model.",
  },
  {
    id: "teams",
    title: "AI for teams",
    description: "Scoping, privacy, cost and care for a model at work.",
  },
] as const

export type BlogTopicId = (typeof blogTopics)[number]["id"]

/** Posts shown first, for people who are new to the subject. */
export const startHere = [
  "what-is-fine-tuning",
  "what-is-lora",
  "run-an-llm-locally",
]
