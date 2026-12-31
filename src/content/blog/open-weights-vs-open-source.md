---
title: Open weights vs open source AI
description: Many "open source" models only share the finished file. What the terms mean and which differences matter to you.
topic: open-models
published: 2026-12-31
---

With ordinary software, open source means you can read the code, change it and rebuild it. Models are harder to fit into that idea, because the code is only a small part of what makes them.

## What makes a model

1. The **weights**: the finished numbers
2. The **code** that trained it
3. The **data** it learned from
4. The **recipe**: settings, order, filtering

## Three levels

**Closed.** You can only use the model through a service. You never hold it.

**Open weights.** You can download the weights, run them, and usually fine-tune them. The data and often the full recipe stay private. Most models called "open source" are of this kind.

**Fully open.** Weights, code, data and recipe are all published, so others could in principle repeat the work. OLMo from the Allen Institute for AI is a well-known example.

The Open Source Initiative published a definition of open source AI in 2024. It asks for the weights, the code, and enough detail about the data to build something equivalent. Many open-weight models don't meet it.

## What open weights give you

- Running it on your own machines, with your data staying there
- Changing it by [fine-tuning](/blog/what-is-fine-tuning/)
- A version that never changes unless you change it
- No supplier who can switch it off

## What they don't

- A way to see what it learned from
- A check for whether a benchmark was in the training data
- Necessarily, permission to do as you like. That depends on the [license](/blog/model-licenses/)

## Does it matter?

For building a product, open weights with a permissive license cover most needs. For research, auditing, or work where you must explain where a model's knowledge comes from, the missing data is a real limit.

## Where we stand

We publish Wind F1's adapter weights, its settings, and the names of the datasets it was trained on. The base model beneath it, Qwen3-8B, was made by another team, and its training data is not public. So the accurate description is an open-weight model with documented fine-tuning, and we try not to claim more than that.
