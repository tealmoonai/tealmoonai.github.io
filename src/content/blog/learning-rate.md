---
title: Choosing a learning rate for fine-tuning
description: The setting that ruins the most training runs. Sensible starting values, and how to tell too high from too low.
topic: training
published: 2026-12-31
---

The learning rate decides how far the weights move at each step. Too far, and the model damages itself. Too little, and nothing seems to happen.

## Starting values

| Method | Try first |
| --- | --- |
| LoRA or QLoRA, supervised | 1e-4 to 2e-4 |
| Full fine-tuning | 1e-5 to 2e-5 |
| DPO with LoRA | 5e-6 to 5e-5 |

LoRA takes higher values because its new weights begin from zero and have further to go. Preference tuning takes lower ones because it is easy to push a model too far.

## Too high

- Loss jumps around, or falls and then climbs.
- Loss becomes `nan`.
- Answers turn repetitive, or fall apart into fragments.
- The model does your task and has lost its [general ability](/blog/catastrophic-forgetting/).

Divide by three and try again.

## Too low

- Loss drifts down slowly and is still falling when you stop.
- Answers look the same as before training.

Multiply by two or three, or train for longer.

## Warmup and decay

Two additions make almost any value safer.

**Warmup** starts near zero and climbs to the full rate over the first few percent of steps. Early gradients are erratic, and warmup keeps them from doing harm.

**Decay** brings the rate down toward the end, so the model settles. Linear and cosine schedules both work well. The difference between them is small.

```python
learning_rate=2e-4,
warmup_ratio=0.03,
lr_scheduler_type="cosine",
```

## Find yours in three short runs

Take a slice of your data and train for a hundred steps at 5e-5, 1e-4 and 3e-4. Compare validation loss, and read a few answers from each. Choose the highest value that stays stable, then step down slightly for the full run.

## It isn't independent

[Batch size](/blog/batch-size-and-gradient-accumulation/) matters: bigger batches give steadier gradients and tolerate a higher rate. So does [LoRA alpha](/blog/lora-alpha/), which multiplies the effect of each step. When you change either one, check the learning rate again.
