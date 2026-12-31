---
title: DoRA, rsLoRA and other LoRA variants
description: A short guide to the options you will find in a LoRA config, what each one changes, and whether it is worth switching on.
topic: lora
published: 2026-12-31
---

Open the settings of a LoRA library and you will find a dozen variations. Most make one small change to the original idea. Here are those you are most likely to meet.

## rsLoRA

Changes the scale from `alpha / r` to `alpha / sqrt(r)`. At low ranks this hardly matters. At high ranks, plain LoRA divides by such a large number that extra capacity goes to waste, and rsLoRA corrects that.

**Try it when** you use a rank of 64 or more. Note that the same alpha now gives a stronger adapter, so lower the learning rate or alpha to match.

## DoRA

Splits each weight into a size and a direction, and trains the two separately. Its authors report results closer to full fine-tuning, mostly at low ranks.

**Try it when** you need a small adapter and it is falling a little short. Training is slower. Check that your serving tool supports it, or plan to merge.

## LoRA+

Uses a higher learning rate for the B matrix than for A. The final adapter is an ordinary LoRA, so nothing changes when you serve it.

**Try it when** you want to reach the same result in fewer steps.

## PiSSA and other starting points

Normally A starts random and B starts at zero. PiSSA starts them from the most important directions of the original matrix, which can speed up early training. It also alters the base weights at the start, so saving and loading need more care.

## VeRA and other tiny adapters

These share fixed random matrices across layers and train only small vectors. The files are far smaller, which helps if you need thousands of adapters, one per customer for example. Otherwise standard LoRA is small enough.

## Should you use one?

For a first project, no. Plain LoRA has the widest support, and problems with it are well documented. A variant might gain you a little. Fixing a bad batch of training examples will often gain you more.

If you do test one, change only that setting, use the same data and seed, and compare on your own [test set](/blog/build-a-test-set/). Published gains are averages over other people's tasks.
