---
title: How to clean a fine-tuning dataset
description: A practical order of work for turning messy examples into data worth training on, starting with the step people skip.
topic: data
published: 2026-12-31
---

A fine-tuned model is a reflection of its examples, flaws included. Cleaning is where most of the quality comes from.

## 1. Read a hundred examples

In full, at random, before writing any code. Take notes on what bothers you. You will find problems no script would have thought to look for: answers that reply to a different question, signatures, "see attached", someone's joke.

Those notes are your cleaning plan.

## 2. Fix what is mechanical

Scripts are good at:

- broken characters and leftover HTML
- repeated greetings, signatures and disclaimers
- empty or cut-off answers
- [duplicates](/blog/remove-duplicate-training-data/)
- examples too long for your training length
- the wrong language

Count what each rule removes, and look at some of it. A rule that quietly drops a third of your data is probably wrong.

## 3. Remove what you can't use

Take out [personal data](/blog/remove-personal-data/), and anything you don't have the right to train on.

## 4. Fix disagreements

Look for similar questions with different answers. Perhaps the policy changed, or two people had different styles. Pick one and rewrite the others. This is slow and often the most valuable hour in the whole project.

## 5. Look at the balance

Count examples by type. If 70 percent are password resets, the model will be excellent at those and unsure of the rest. Trim the largest groups and add to the smallest.

Count openings as well. If a quarter of answers start with "Thank you for reaching out", so will your model.

## 6. Ask the final question

For each example that remains: *would I be happy if the model said exactly this to a user?* If not, fix it or drop it.

## Keep it repeatable

Save the raw data untouched and do the cleaning in a script, with manual edits stored separately. When you learn something new, you can run it all again. Give each result a version, and write that version beside every model you train.

## How far to go

Stop when a fresh random sample of fifty has no more than one or two you would change. Perfect isn't needed. Consistent is.
