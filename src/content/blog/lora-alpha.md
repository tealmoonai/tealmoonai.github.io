---
title: LoRA alpha explained
description: Alpha is a volume control for your adapter. What it does, how it relates to rank and learning rate, and what to set it to.
topic: lora
published: 2026-12-31
---

Alpha confuses people because it sounds like another measure of size. It isn't. It is a multiplier.

## The formula

The adapter's output is scaled before being added to the model's:

```text
scale = alpha / r
output = original(x) + scale * adapter(x)
```

With `r=32` and `alpha=64`, the scale is 2, so the adapter's contribution is doubled. With `r=32` and `alpha=16`, it is halved. Those first two numbers are what Wind F1 uses.

## Why divide by rank?

The aim was convenience. Dividing by `r` is meant to keep the overall strength steady when you change rank, so you don't have to search for a new learning rate each time. For that to work you have to leave alpha alone or move it knowingly.

A variant called rsLoRA divides by the square root of `r` instead. Its authors argue that plain division shrinks the update too much at high ranks. In the PEFT library it is the `use_rslora` option.

## How it relates to learning rate

During training, raising alpha has an effect similar to raising the learning rate: each step moves the output further. That is why tuning both at once is wasted effort. Fix alpha, then adjust the [learning rate](/blog/learning-rate/).

## What to set

Two conventions are common:

- `alpha = r`, a scale of 1
- `alpha = 2 * r`, a scale of 2

Either is fine. Choose one and keep the ratio constant through a project.

## Changing it after training

Because it is only a multiplier, you can alter the scale of a finished adapter when you load it. Lowering it a little can soften an adapter that is too strong, such as one that has made every answer extremely short.

Treat that as a quick experiment. If a lower scale turns out better, the more dependable fix is to train again for fewer steps or with a lower learning rate, then test that version properly.

## Common mistake

Going from `r=16, alpha=32` to `r=64, alpha=32` cuts the scale from 2 to 0.5. If the bigger adapter then seems weaker, this is likely why.
