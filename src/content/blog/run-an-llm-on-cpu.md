---
title: Can you run an LLM without a graphics card?
description: Yes, within limits. What decides the speed, which models are pleasant to use, and settings that help.
topic: local-ai
published: 2026-12-31
---

You can. It is slower, and knowing why helps you pick a model that is still pleasant to use.

## Memory speed is the limit

To write one token, the model has to read nearly all its weights. So the speed is capped by how fast your memory can deliver them:

```text
tokens per second (at most) = memory bandwidth / model size
```

A desktop with dual-channel DDR5 moves around 80 GB per second. An 8B model in 4-bit is about 5 GB. That gives a ceiling of 16 tokens a second, and real results are lower.

A modern graphics card moves several hundred GB per second or more, and there is your difference.

## What to expect

People read at roughly 5 tokens a second, so anything above that keeps up with you. On a typical recent desktop or laptop:

- **1B to 4B models** feel quick.
- **7B to 8B** are usable.
- **14B and up** mean waiting.

[Mixture of experts](/blog/mixture-of-experts/) models are a good match for CPUs. They need the memory of a large model but read only part of it for each token.

## Long prompts hurt

Before answering, the model has to read your prompt, and that depends on raw computing power, where CPUs are weak. A short question starts quickly. A twenty-page document may take minutes before the first word.

Keep prompts short, and paste the relevant section instead of the whole file.

## Settings that help

- **Use a 4-bit file.** Less to read means faster. `Q4_K_M` is a good choice.
- **Match threads to physical cores.** More isn't better. Extra threads fight over the same memory.
- **Fill both memory channels.** One stick of RAM instead of two can halve your speed.
- **Close heavy programs.** If the model spills over to disk, it slows to a crawl.

## Good uses

CPU is fine for jobs that don't need an instant reply: sorting a folder of notes overnight, tagging, short rewrites, or trying a model before deciding on hardware.

To begin, install one of the [local tools](/blog/local-llm-tools-compared/) and start with a 4B model. If it feels quick, go up a size.
