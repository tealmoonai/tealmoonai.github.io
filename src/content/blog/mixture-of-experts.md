---
title: Mixture of experts models explained
description: A model with 30 billion parameters that runs like one with 3 billion. How that works, and what it means for your hardware.
topic: open-models
published: 2026-12-31
---

You may have seen a name like `30B-A3B`. It means 30 billion parameters in total, with about 3 billion **active** for each token. That is a mixture of experts model, or MoE.

## How it works

In an ordinary (dense) model, every token passes through every weight. In an MoE, parts of each layer are split into many smaller networks called experts. A small router looks at each token and sends it to a few of them, perhaps 8 of 128. The rest sit idle.

The knowledge of a large model is available, while each token does the work of a small one.

## The experts aren't experts

The name suggests one for law, one for cooking. In practice, they specialize in patterns that are hard to name, often to do with grammar or kinds of tokens. You can't pull out "the medical expert".

## What it means for you

**Memory: count all of it.** Any expert might be needed for the next token, so every one has to be loaded. A 30B MoE needs about as much memory as any other 30B model.

**Speed: count the active part.** Writing is much quicker than in a dense model of the same total size.

That makes MoE a good fit where memory is plentiful and slow: Macs with a lot of shared memory, or [computers without a graphics card](/blog/run-an-llm-on-cpu/).

## Compared with dense models

| | Dense 8B | Dense 30B | MoE 30B, 3B active |
| --- | --- | --- | --- |
| Memory in 4-bit | 5 GB | 18 GB | 18 GB |
| Speed | Quick | Slow | Quickest |
| Ability | Good | Better | Usually between the two |

These are tendencies. A well-trained small model can beat a poor MoE.

## Fine-tuning one

It is possible and fussier. The router can become unbalanced, sending everything to a few experts. Support in training tools varies, and a [LoRA](/blog/lora-target-modules/) aimed at ordinary layer names may miss the experts entirely. For a first project, choose a dense model.

## When to choose one

If it fits in your memory, and speed matters, try it. If you have 8 or 12 GB of VRAM, a dense model that fits completely will serve you better than an MoE that doesn't.
