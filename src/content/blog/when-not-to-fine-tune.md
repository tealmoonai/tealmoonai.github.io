---
title: Six reasons not to fine-tune a model
description: Fine-tuning is useful, and it is also easy to reach for too early. These are the cases where something else will serve you better.
topic: fine-tuning
published: 2026-12-31
---

We offer custom fine-tuning, so take this as advice against our own interest. Plenty of projects don't need it.

## 1. The facts change

Prices, stock, policies and schedules belong in a database or document store. Training them into weights gives you a model that is confidently out of date. Use [retrieval](/blog/fine-tuning-vs-rag/).

## 2. You haven't tried a good prompt

If the current prompt is one line long, there is probably a lot of improvement available for free. Add a format, some examples and instructions for odd cases first.

## 3. You can't say what a good answer looks like

Training needs examples of the right answer. If two people on your team would write very different ones, the model will learn the average of a disagreement. Settle the standard first, on paper, with real cases.

## 4. You have no way to measure it

Without a set of test questions, you can't tell whether the new model is better or just different. Building [a small test set](/blog/build-a-test-set/) takes an afternoon, and is useful even if you never train anything.

## 5. Ordinary code would do

Checking a date format, adding numbers, or routing by a fixed keyword doesn't need a language model. Code is faster, cheaper and gives the same answer every time.

## 6. Nobody will look after it

A tuned model needs an owner. Inputs drift, base models are replaced, and someone has to notice. If the project ends the day the model ships, a well-kept prompt is easier to hand over.

## When it does make sense

The case gets strong when several of these are true:

- the task is narrow and repeats often
- the behavior is easy to show and hard to describe
- you have, or can write, a few hundred good examples
- you want a smaller model, or one that runs on your own hardware
- you can already measure whether an answer is good

If that sounds like your situation, the [project checklist](/blog/fine-tuning-checklist/) covers what to do next.
