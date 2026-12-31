---
title: How much VRAM do you need to run an LLM?
description: A quick formula, a table by model size, and the part most calculators leave out.
topic: local-ai
published: 2026-12-31
---

Three things use graphics memory when a model runs: the weights, the context, and some overhead.

## 1. The weights

```text
GB = billions of parameters * bits per weight / 8
```

An 8B model in 4-bit: `8 * 4 / 8 = 4 GB`. In practice, 4-bit files average a bit over 4 bits per weight, so expect about 5.

| Model | 16-bit | 8-bit | 4-bit |
| --- | --- | --- | --- |
| 4B | 8 GB | 4 GB | 2.5 GB |
| 8B | 16 GB | 8 GB | 5 GB |
| 14B | 28 GB | 14 GB | 9 GB |
| 32B | 64 GB | 32 GB | 19 GB |
| 70B | 140 GB | 70 GB | 42 GB |

## 2. The context

This is the part that gets forgotten. As a conversation grows, the model stores notes about every token so far, called the KV cache. For Qwen3-8B it comes to about 1.2 GB for 8,000 tokens and 4.7 GB for 32,000, in 16-bit.

So an 8B model that loads happily into 8 GB may run out halfway through a long document. We go through the arithmetic in [context length and memory](/blog/context-length-and-memory/).

## 3. Overhead

Leave 1 to 2 GB for working space, your desktop and your browser.

## Putting it together

An 8B model in 4-bit with 8,000 tokens of context: `5 + 1.2 + 1 = about 7 GB`. It fits on an 8 GB card, just.

## If it doesn't fit

- Use a smaller file, down to 4-bit. Below that, quality drops quickly.
- Shorten the context.
- Let some layers run from system memory. It works, and speed falls sharply with each layer you move.
- Use a smaller model. A 4B model that fits is usually nicer to use than an 8B one that doesn't.

## Serving several people

Weights are shared, but each conversation has its own context. Ten people with 8,000 tokens each need about 12 GB for context alone with this model.

## Training takes more

These figures are for running a model. Fine-tuning also stores gradients and intermediate results. [QLoRA](/blog/what-is-qlora/) keeps that manageable: around 12 to 16 GB is a workable minimum for an 8B model with short examples.
