---
title: What drives the cost of a custom AI model
description: Training is rarely the expensive part. Where the time and money go, and how to keep a first project small.
topic: teams
published: 2026-12-31
---

People ask what it costs to train a model. For fine-tuning, the training run is often the smallest item on the list.

## Where it goes

**Data: usually the largest part.** Finding examples, getting permission, removing private details, fixing inconsistencies, writing missing ones. It takes the time of people who know the work, and their time is the hardest to get.

**Evaluation.** Building a [test set](/blog/build-a-test-set/) and reading answers after every round.

**Training.** A [LoRA](/blog/what-is-lora/) run on a small model takes from minutes to a day on one rented graphics card. You will do it many times, and even so it seldom adds up to much.

**Connecting it.** Getting it into the tool people already use: logins, permissions, logs, a fallback when it fails.

**Running it.** Paid every month, for as long as it is in use.

**Upkeep.** Reviewing failures, refreshing data, replacing the base. See [maintaining a model](/blog/maintain-a-model/).

## What makes it dearer

- Several tasks in one model
- Data spread over many systems
- No agreement on what a good answer is
- Strict rules on where data may go
- Needing instant replies at busy times

## What makes it cheaper

- One task, clearly described
- Examples that already exist
- A small model that is good enough
- One person who can decide
- Overnight processing in place of instant answers

## Estimating the running cost

```text
requests per month
  x (tokens in + tokens out)
  = tokens per month
```

With a hosted service, multiply by the price per token. With your own hardware, the cost is about the same whether you use it or not, so it depends on keeping it busy. [Self-hosting vs API](/blog/self-hosting-vs-api/) compares them.

## Spend in stages

1. **A few days:** a good prompt and a test set. Is the task possible?
2. **A few weeks:** a first tuned model, tried by a handful of people.
3. **Then** decide on the full version.

Each stage can end the project cheaply. The costly mistake is finding out in month six what stage one would have told you.

If you would like a view on your own case, [describe it to us](/custom/). If a prompt would do, we will say so.
