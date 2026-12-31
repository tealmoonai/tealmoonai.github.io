---
title: Batch size and gradient accumulation
description: How to train with a large batch on a card that only fits a small one, and what size to aim for.
topic: training
published: 2026-12-31
---

Batch size is how many examples the model looks at before it updates its weights. One example gives a noisy hint about which way to move. The average of sixteen gives a better one.

## The problem

Every example in a batch takes memory at the same time. With long conversations and an 8B model, you may only fit one or two.

## The trick

Gradient accumulation splits a batch into pieces. The model processes one piece, keeps the gradients, processes the next, adds those on, and updates once at the end.

```python
per_device_train_batch_size=2,
gradient_accumulation_steps=8,
# effective batch size: 16
```

The result is nearly the same as a true batch of 16. The price is time, because the pieces run one after another.

## What to aim for

An effective batch of 8 to 32 suits most fine-tuning. Below 4, training gets jumpy. Far above 32, a small dataset gives you very few updates: with 500 examples and a batch of 64, one epoch is only 8 steps.

If you raise the effective batch, you can usually raise the [learning rate](/blog/learning-rate/) a little too.

## Which to raise first

Set the per-device batch as high as fits, then reach your target with accumulation. Bigger real batches use the GPU better. Two pieces of eight will finish sooner than eight pieces of two.

## Don't waste it on padding

Examples in a batch must be the same length, so short ones are padded with filler. A 100-token message beside a 2,000-token one is almost all filler. Two ways around it:

- **Group by length**, so similar examples share a batch.
- **Packing**, which joins several short examples into one long sequence. It is quicker still, but the library has to keep the examples from seeing each other. Check that yours does.

## Reading the step count

Most tools count a step as one *update*, not one piece. If your progress bar shows eight times fewer steps than you expected, accumulation is why. Keep it in mind for warmup, logging and saving, which are all counted in steps.
