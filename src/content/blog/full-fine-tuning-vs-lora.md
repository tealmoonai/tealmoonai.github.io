---
title: Full fine-tuning vs LoRA
description: One updates every weight in the model, the other trains a small add-on. A comparison of memory, quality, files and risk.
topic: fine-tuning
published: 2026-12-31
---

There are two broad ways to fine-tune. Full fine-tuning updates every weight. LoRA freezes the original weights and trains a small set of new ones beside them.

## What full fine-tuning asks of you

Training needs far more memory than running a model. For each weight you keep the weight itself, its gradient, and usually two more numbers for the Adam optimizer. In a common mixed-precision setup that adds up to roughly 16 bytes per parameter, so an 8-billion-parameter model needs well over 100 GB before counting the data passing through it.

The result is a complete new copy of the model: about 16 GB for an 8B model in 16-bit.

## What LoRA asks of you

With LoRA only the add-on needs gradients and optimizer state, and it is often around one percent of the model's size. The frozen weights can also be stored in 4-bit, which is called [QLoRA](/blog/what-is-qlora/). That brings training an 8B model within reach of a single consumer GPU.

The result is an adapter file, often a few hundred megabytes, that you load on top of the base.

## Side by side

| | Full fine-tuning | LoRA |
| --- | --- | --- |
| Weights trained | All | Small add-on |
| Memory | Very high | Modest |
| Output | Whole model | Adapter file |
| Going back | Reload the old model | Remove the adapter |
| Large changes | Stronger | More limited |

## Which gives better results?

For changes in style, format and task behavior, LoRA usually comes close to full fine-tuning. The gap tends to show when you ask for a big shift, such as teaching a new language or absorbing a very large body of text. There, the limited capacity of a small adapter starts to matter.

LoRA has a quieter advantage: since the base stays frozen, it often [forgets less](/blog/catastrophic-forgetting/) of what the model could already do.

## A sensible default

Start with LoRA. It is cheaper to run, so you can afford more attempts, and most of the improvement in a project comes from fixing data between attempts. Move to full fine-tuning only if you have a test showing LoRA has stopped improving and data isn't the reason.
