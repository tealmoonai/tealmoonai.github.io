---
title: What is GRPO? Training with answers you can check
description: GRPO lets a model practice on problems and learn from its own attempts. How it works and which tasks it suits.
topic: preference-tuning
published: 2026-12-31
---

GRPO, group relative policy optimization, is a reinforcement learning method that became well known for training models to reason. Its idea is easy to follow: let the model try several times, and learn from which attempts went better than the rest.

## One round

1. Give the model a problem.
2. Have it write several answers, eight for example.
3. Score each one with a **reward function**.
4. Compare each score with the group's average.
5. Make the above-average attempts more likely and the others less likely.

Comparing within the group is the clever part. Older methods train another model to estimate what score to expect. Here the group's average does that job.

## The reward function

This is code that you write. It can be simple:

```python
def correct_answer(completions, answer, **kwargs):
    return [
        1.0 if extract_number(text) == expected else 0.0
        for text, expected in zip(completions, answer)
    ]
```

It works well for anything a program can check: a math result, whether code passes its tests, whether output is valid JSON. You supply problems and a way to check them. You don't supply worked solutions, so the model finds its own.

## What it needs

- **A task the model sometimes gets right.** If all eight attempts fail, there is nothing better than average to learn from. Start with easier problems.
- **A checkable result.** "Is this a kind reply?" isn't one.
- **Computing power.** Most of the time goes on generating attempts, so it is much slower than supervised training on the same number of examples.

## Models will cheat

Whatever you reward is what you will get. Reward long reasoning and you will get rambling. Reward a certain format and you will get the format with nonsense in it. Read real outputs during training, and don't rely on a rising score.

## Should you use it?

Not first. If you have good example answers, [supervised fine-tuning](/blog/sft-vs-dpo/) is simpler and quicker. GRPO earns its place when solutions are hard to write and easy to check, and when you already have a model that is right some of the time.
