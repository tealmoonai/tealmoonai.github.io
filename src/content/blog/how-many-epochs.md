---
title: How many epochs should you train for?
description: Epochs, steps and when to stop. Why one to three passes is usually enough, and why the last checkpoint isn't always the best.
topic: training
published: 2026-12-31
---

An epoch is one pass over your whole dataset. A step is one update of the weights. They are tied together by the batch size:

```text
steps per epoch = examples / effective batch size
```

With 2,000 examples and a batch of 16, one epoch is 125 steps.

## Typical numbers

- **Under 500 examples:** 2 to 4 epochs
- **500 to 10,000:** 1 to 3
- **Tens of thousands or more:** 1, or even part of one

These assume clean, varied data. Repetitive data behaves as if there were more passes than you set, because the model keeps meeting the same thing.

## What happens if you go on too long

The model moves from learning the pattern to remembering the examples. Training loss continues to fall while quality on new inputs gets worse. You may see phrases from your dataset turning up where they don't belong. This is [overfitting](/blog/overfitting/).

In a loss chart with several epochs, there is often a sudden drop at the start of the second one. The model isn't cleverer at that moment. It has seen those examples before.

## Let validation decide

Hold back a small part of your data, measure loss on it as you train, and save checkpoints along the way.

```python
eval_strategy="steps",
eval_steps=50,
save_steps=50,
load_best_model_at_end=True,
metric_for_best_model="eval_loss",
```

Set the epochs a little higher than you think you need and pick the best checkpoint afterwards.

## But read the answers too

Validation loss is a guide, not a verdict. For chat models, the checkpoint people prefer is sometimes a little before or after the one with the lowest loss. Take the best two or three, run your [test set](/blog/build-a-test-set/) on each, and compare the answers.

## If one epoch isn't enough

Ask why before adding more. If the model still isn't doing the task after three passes, it is more likely that the examples are inconsistent, or the learning rate is too low, than that it needs a fourth.
