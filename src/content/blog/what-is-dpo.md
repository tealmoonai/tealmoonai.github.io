---
title: What is DPO? Direct preference optimization explained
description: DPO teaches a model by showing pairs of answers and saying which is better. How it works and when to add it to your training.
topic: preference-tuning
published: 2026-12-31
---

Some qualities are hard to write down but easy to recognize. You may struggle to define "gets to the point", yet you can compare two answers and choose. DPO turns choices like that into training.

## The data

Each example has three parts:

```json
{
  "prompt": "How do I undo my last git commit?",
  "chosen": "Run `git reset --soft HEAD~1`. Your changes stay staged.",
  "rejected": "Great question! Git is a powerful tool that..."
}
```

## What training does

DPO raises the probability of the chosen answer compared with the rejected one. That alone could push the model anywhere, so it is held back by a **reference model**: a frozen copy from before DPO started. The further the model drifts from the reference, the higher the cost.

A setting called [beta](/blog/dpo-beta/) decides how tightly it is held.

## Why it caught on

The earlier approach, [RLHF](/blog/what-is-rlhf/), trains a separate reward model and then uses reinforcement learning. It works, but has many moving parts. DPO reaches a similar goal with ordinary training, and no reward model.

## Where it fits

DPO usually comes second. First, supervised fine-tuning teaches the model to do the job. Then DPO adjusts how. It refines behavior the model already has, so it is a weak way to teach something new.

Wind F1 followed this order. After supervised training on chat data, it had 157 DPO steps on 2,500 preference pairs. Some of those pairs were chosen to favor direct answers over padded ones, which is where the "Crisp" in its name comes from.

## With TRL

```python
from trl import DPOConfig, DPOTrainer

trainer = DPOTrainer(
    model=model,
    args=DPOConfig(beta=0.1, learning_rate=5e-6, output_dir="dpo"),
    train_dataset=pairs,
    processing_class=tokenizer,
)
trainer.train()
```

With a LoRA adapter, the reference can be the same model with the adapter switched off, so you don't need a second copy in memory.

## What to be careful about

The model learns whatever separates the two sides, whether or not you meant it to. If chosen answers are always shorter, it learns "be short". [Building a good preference dataset](/blog/build-a-preference-dataset/) is most of the work.
