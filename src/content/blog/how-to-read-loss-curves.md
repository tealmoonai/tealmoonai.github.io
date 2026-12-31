---
title: How to read a loss curve
description: What the falling line does and doesn't tell you, and what common shapes mean when you fine-tune a language model.
topic: training
published: 2026-12-31
---

Loss measures how surprised the model was by the correct next token. Lower means less surprised. During training you will see one curve for the training data and, if you set it up, another for validation data the model isn't trained on.

## Shapes you will see

**Quick drop, then a gentle slope.** Healthy. The fast part is often the model learning the format. The slow part is everything else.

**Flat from the start.** Nothing is being learned. The learning rate may be too low, the adapter may not be attached, or the [labels may be masked](/blog/loss-masking/) entirely.

**Spikes that recover.** Normal in small numbers, and usually a few odd examples. If it is the same step each epoch, find that batch and read it.

**Climbing, or `nan`.** The learning rate is too high, or there is a number format problem. Stop the run.

**Training falls, validation rises.** The model is memorizing. The best checkpoint was near the point where the lines parted. See [overfitting](/blog/overfitting/).

**Steps down at each new epoch.** The model recognizes examples from the last pass. Expect this with small datasets, and take it as a sign to consider stopping.

## What the number means

There is no universal good value. Code is predictable and scores low. Creative writing is open-ended and scores high. A loss of 1.2 on one dataset may be better work than 0.6 on another.

Only compare runs that share the same data, template and masking. Even switching from training on whole conversations to training on replies only will move the number without the model being any better or worse.

## What it can't tell you

Loss doesn't know whether an answer is true, helpful or safe. It can only say how closely the model matches your examples. If those examples contain mistakes, low loss means the model has learned them.

So use the curve to find broken runs, and to choose a few candidate checkpoints. Then use [a proper test](/blog/evaluate-a-fine-tuned-model/) to choose between them.

## Make it readable

Loss for single batches is noisy. Smooth the line a little, log every five or ten steps, and measure validation often enough to have ten or more points. Two validation points can't show you a trend.
