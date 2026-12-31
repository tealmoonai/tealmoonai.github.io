---
title: Catastrophic forgetting: when training makes a model worse
description: A model can improve at your task while quietly losing skills it had before. How to notice it and how to limit it.
topic: fine-tuning
published: 2026-12-31
---

You train a model to write product descriptions. It does that beautifully. Then someone asks it to add up a short list of numbers and it writes a product description. That is catastrophic forgetting: new training overwriting old ability.

## Why it happens

A model's skills aren't stored in separate drawers. The same weights serve many of them. Training moves the weights to reduce mistakes on the examples you provide, and nothing in that process protects abilities your examples don't use.

## What makes it more likely

- A learning rate that is too high
- Too many passes over a small dataset
- Examples that all look the same
- Updating every weight, instead of using a small adapter

## How to notice

You won't see it in your training numbers. Loss will look healthy, because loss only measures your task.

Keep a second, general test alongside your main one. Twenty or thirty prompts is enough: some arithmetic, a summary, a bit of code, a question in another language if you need one, a normal chat message. Run it on the model before training and after each serious run, and read the answers next to each other.

## How to limit it

1. **Mix in general examples.** Adding a share of varied, ordinary instruction data reminds the model of the rest of its job.
2. **Train less.** Lower the learning rate or stop earlier. Many small datasets need only one to three passes.
3. **Use LoRA.** With the base weights frozen, there is less to overwrite, and you can remove the adapter if it goes wrong.
4. **Vary the prompts.** If every example begins the same way, the model may learn to answer everything that way.

## When it doesn't matter

A model that only sorts emails doesn't need to write poetry. If inputs are controlled and the task is fixed, losing unrelated skills is a fair trade. Just make it on purpose, and write down that the model is for that task only, so nobody later uses it as a general assistant.
