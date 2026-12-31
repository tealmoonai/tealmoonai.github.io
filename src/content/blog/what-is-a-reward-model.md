---
title: What is a reward model?
description: A model whose only job is to score answers. How it is trained, what else you can use it for, and why its scores need care.
topic: preference-tuning
published: 2026-12-31
---

A reward model reads a prompt and an answer and returns a single number: how good is this? It writes nothing itself.

## How it is trained

People are poor at giving absolute scores. One person's 7 is another's 5. They are much better at comparing, so the training data is pairs: this answer is better than that one.

The model is usually a language model with its output layer replaced by one that gives a single number. Training pushes the score of the preferred answer above the other. The numbers have no unit. Only the order matters.

## What it is used for

**Reinforcement learning.** This is its original job in [RLHF](/blog/what-is-rlhf/), standing in for a person so the main model can practice.

**Best-of-n.** Generate several answers, score them, and return the top one. It needs no further training of the main model. The cost is that each reply takes several times the computing.

**Filtering data.** Score a large set of examples and review the lowest by hand. This is a good way to find bad ones quickly.

**Making pairs.** Take the highest and lowest of several answers as a chosen and rejected pair for [DPO](/blog/what-is-dpo/).

## Where scores mislead

- **Length.** Many reward models lean toward longer answers, because the people who labeled the data did.
- **Confidence.** A fluent wrong answer can beat a hesitant right one.
- **Unfamiliar ground.** A model trained on general chat has little idea what a good tax explanation is, and will give it a score all the same.
- **Pressure.** Optimize hard against any scorer and you will find its weak spots. The score continues to rise while the answers get worse.

## Test one before trusting it

Collect fifty pairs from your own task where you know which answer is better. See how often the reward model agrees with you. Random guessing gets half right, so anything near that is useless to you.

Then look at the disagreements. If it always sides with the longer answer, you have learned what it really measures.
