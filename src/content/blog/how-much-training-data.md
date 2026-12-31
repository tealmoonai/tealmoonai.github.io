---
title: How much data do you need to fine-tune a model?
description: Usually hundreds, sometimes thousands, rarely more. How to estimate it for your task and find out if more would help.
topic: data
published: 2026-12-31
---

Less than most people expect, as long as it is good. Here are rough ranges for supervised fine-tuning of a capable open model:

| Goal | Examples |
| --- | --- |
| Fixed format or tone | 100 to 500 |
| Sorting into categories | 50 to 200 per category |
| A specialist writing task | 500 to 3,000 |
| Turning a base model into a chat model | Several thousand or more |
| A new language or field | Far more, often as plain text |

Take these as places to begin, not targets.

## What changes the number

**Variety beats volume.** Three hundred examples that cover every kind of request you get will do more than three thousand of the most common kind.

**Consistency lowers it.** If the same input always leads to the same style of output, the pattern is quick to learn. If your examples disagree, more of them only adds noise.

**The starting model matters.** An instruct model already knows how to answer, so it needs less.

## Find out if more would help

Don't guess. Train on a quarter of your data, then half, then all of it, and score each on the same [test set](/blog/build-a-test-set/).

- **Still climbing?** More data will probably help.
- **Levelled off?** It won't. Look at quality, or at which kinds of question still fail.

This costs three short runs and can save weeks of labeling.

## Collect in rounds

1. Write or gather 200 examples.
2. Train and test.
3. Read the failures and group them by cause.
4. Add 50 to 100 examples aimed at the biggest group.
5. Repeat.

Each round tells you what to collect next. Gathering 5,000 examples before the first training run usually means finding out late that they share a flaw.

## If you only have fifty

Put them in your test set and in your prompt. Fifty good examples are a fine basis for a [few-shot prompt](/blog/fine-tuning-vs-prompt-engineering/), and will show whether fine-tuning is worth pursuing. You can also use them as a pattern for [synthetic data](/blog/synthetic-training-data/), with care.
