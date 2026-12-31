---
title: A fine-tuning project checklist
description: The steps from idea to released model, in order, with the questions to answer before moving on from each one.
topic: fine-tuning
published: 2026-12-31
---

Most of the work in fine-tuning happens before and after the training run. This list follows a project in order. If you can't answer a question, that is the step to spend time on.

## Before you collect anything

- What goes in, and what should come out? Write one real example of each.
- What does the model do wrong today, with a good prompt?
- Who decides whether an answer is good?
- Is [something simpler](/blog/when-not-to-fine-tune/) enough?

## Test set

- Have you set aside 50 or more real cases that will never be used for training?
- Do they include hard, odd and empty inputs?
- Have you scored the current model on them? That number is your baseline.

## Data

- Do you have the right to use it? Has [personal data](/blog/remove-personal-data/) been removed?
- Has someone read at least 100 examples in full?
- Are duplicates gone, and is nothing shared with the test set?
- Would you be happy if the model answered exactly like these examples?

That final question is the most useful one here. The model will.

## Training

- Is the license of the base model suitable?
- Is the [chat template](/blog/chat-templates/) the one the model expects?
- Did a tiny run work first? Train on 20 examples until the model repeats them. If it can't, something is broken, and a longer run won't fix it.
- Are the settings, data version and random seed saved with each run?

## Checking

- Is it better than the baseline on the test set?
- Is it still fine on general questions?
- Have people compared answers [without knowing which model wrote them](/blog/blind-model-comparison/)?

## Release

- Is there a [model card](/blog/write-a-model-card/) that says what it is for and where it fails?
- Can you go back to the old version quickly?
- Who gets told when it produces something bad?

## Afterwards

- Are real failures being collected, with permission, for the next round?
- Is there a date to look at it again?
