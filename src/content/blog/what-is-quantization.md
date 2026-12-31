---
title: What is quantization? Smaller models, explained
description: Storing a model's numbers with fewer digits makes it far smaller and only a little worse. How it works and where the limits are.
topic: local-ai
published: 2026-12-31
---

A language model is billions of numbers. Quantization stores each one with less precision, so the model takes up less memory.

## A small example

Say a group of weights is `0.12, -0.53, 0.98, 0.31`. In 16-bit, each takes 2 bytes.

To store them in 4-bit you have only 16 possible values. So you pick a scale for the group, write each weight as the nearest whole number of steps, and keep the scale beside them. With a step of 0.14 you store `1, -4, 7, 2`, and read back `0.14, -0.56, 0.98, 0.28`.

Close, not exact. That difference is the cost.

## Why it works at all

Models are robust. Each output depends on huge numbers of weights, and small errors in both directions mostly cancel out. Using a separate scale for each small group keeps the errors low too.

## What you gain

- **Memory.** 4-bit is about a quarter of 16-bit.
- **Speed, often.** Running a model is mostly a matter of moving weights through memory, and there is less to move.

## What you lose

| Bits | Effect in general |
| --- | --- |
| 8 | Hard to notice |
| 5 to 6 | Very slight |
| 4 | Small, and usually worth it |
| 3 | Noticeable |
| 2 | Often poor |

Larger models cope better than small ones. Arithmetic, code and less common languages tend to suffer first.

## Names you will see

- **GGUF** files (`Q4_K_M`, `Q8_0`) for llama.cpp, Ollama and LM Studio. See [what is GGUF](/blog/what-is-gguf/).
- **GPTQ** and **AWQ**, prepared using sample data, mostly for GPU servers.
- **bitsandbytes**, which quantizes while loading. Handy for experiments and [QLoRA](/blog/what-is-qlora/).

## Choosing

Start with 4-bit. If your task is sensitive to small errors and you have the memory, try 8-bit and compare. Given the choice, a larger model in 4-bit usually beats a smaller one in 16-bit that takes up the same space.

Test on your own prompts either way. Averages can hide a drop in the one thing you need.
