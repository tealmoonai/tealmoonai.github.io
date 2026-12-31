---
title: LoRA rank explained: how to pick r
description: Rank sets how much an adapter can learn and how big it gets. What common values mean and a simple way to choose one.
topic: lora
published: 2026-12-31
---

When you set up LoRA, `r` is usually the first number you are asked for. It controls the capacity of the adapter.

## What it means

LoRA expresses a change to a big matrix as the product of two thin ones. Rank is how thin. With `r=8`, every change has to be built from 8 basic directions. With `r=64`, there are 64 to combine.

Size grows in step with rank. Double `r` and you double the adapter's parameters and its file size.

For one 4096 by 4096 matrix:

| Rank | Added values | Share of original |
| --- | --- | --- |
| 8 | 65,536 | 0.4% |
| 16 | 131,072 | 0.8% |
| 32 | 262,144 | 1.6% |
| 64 | 524,288 | 3.1% |

## What different jobs need

- **8 to 16** suits narrow changes: a format, a label set, a tone.
- **16 to 32** is a solid default for general instruction tuning.
- **64 and up** is for larger datasets or bigger shifts, such as a new domain or language.

These are starting points and not rules. Wind F1 uses 32, since it had to teach a base model to hold a conversation.

## Higher isn't simply better

More capacity makes it easier to memorize a small dataset. If you have 300 examples and `r=128`, the adapter has plenty of room to learn them by heart instead of learning the pattern. It also takes more memory and makes a larger file.

## How to choose

1. Start at 16.
2. Get your data and learning rate working.
3. Try 32 on the same data with everything else unchanged.
4. If your test score improves clearly, keep going up. If not, stay at 16.

If changing rank does nothing, the limit is elsewhere, and usually it is the data.

## Watch alpha when you compare

The strength of an adapter is `alpha / r`. Change `r` alone and you change the strength too, so you would be testing two things at once. Keep the ratio fixed while comparing ranks. [LoRA alpha explained](/blog/lora-alpha/) goes through why.
