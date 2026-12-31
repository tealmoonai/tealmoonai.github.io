---
title: Fine-tuning vs prompting: where to start
description: Prompts are quick to change and cost nothing to train. Here is how far they go, and the signs that you have reached their limit.
topic: fine-tuning
published: 2026-12-31
---

Start with the prompt. It takes minutes to change, works with any model, and everything you learn while writing it will help if you fine-tune later.

## Give the prompt a fair try

Many "the model can't do this" problems are really unclear instructions. Before giving up on a prompt, check that it has:

- the task stated in one or two plain sentences
- the exact output format, shown and not just described
- two to five worked examples, including an awkward one
- what to do when the input is missing something or makes no sense

Examples do the most work. A model copies a pattern it can see more reliably than one it has been told about.

## Signs you have hit the limit

- The prompt is long, and each new rule breaks an older one.
- The model follows the format nine times in ten, and the tenth causes trouble.
- You are paying to send the same two pages of instructions with every request.
- You want to move to a smaller model, but it can't follow the prompt that a larger one handles.

The last one is a common and good reason to fine-tune. A small model trained for one job can often do that job well, even when it is weaker in general.

## What each one costs

A prompt costs tokens on every request. Fine-tuning costs time up front: gathering examples, training, and testing. It also adds upkeep, because a new base model means training again, while a prompt usually moves over with small edits.

## Turn the prompt into data

If you do move on, your prompt work isn't wasted. The examples in it become your first training examples. The rules in it become the checklist for reviewing the rest. The failures you noted become your [test set](/blog/build-a-test-set/).

Keep the best prompt as your baseline too. A fine-tuned model should be compared against the base model *with that prompt*, not against the base model with no help. Otherwise you will credit training for something a paragraph of instructions could have done.
