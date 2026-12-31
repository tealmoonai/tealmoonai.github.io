---
title: Why are AI answers so long, and how do you fix it?
description: Models learn to pad because raters reward it. What works to get shorter answers, from a line in the prompt to a round of training.
topic: preference-tuning
published: 2026-12-31
---

Ask a simple question and you often get a warm opening, a restated question, six bullet points and a closing offer to help further. That isn't an accident. It was learned.

## Where it comes from

**People prefer longer answers when rating them.** Side by side, the longer one looks more thorough, even if the short one was enough. Training on those ratings teaches length.

**Example data is wordy.** Many public datasets contain answers written by other models, with their habits included.

**Hedging is safe.** Adding every caveat rarely gets an answer marked as wrong.

## Fix it in the prompt

Being specific beats asking it to "be concise".

- "Answer in at most three sentences."
- "Start with the answer. Do not repeat the question."
- "No introduction and no closing remarks."

One short example of the style you want is worth more than any of these. A hard token limit isn't a fix, because it cuts answers off instead of making them shorter.

## Fix it in training

If a prompt won't hold, training will.

1. **Clean the supervised data.** Remove openers such as "Great question!" and closing offers. The model copies what is there.
2. **Add preference pairs** in which the better answer is direct and the worse one says the same thing with padding. Keep the facts equal, so that directness is the only lesson.

This was the aim of our first model. Wind F1 8B Crisp had a [DPO](/blog/what-is-dpo/) stage that included pairs chosen against wordiness.

## Don't go too far

A model pushed only toward short will start leaving out things people need: a warning, a condition, a step. "How do I delete this table?" deserves a mention of backups.

So include pairs where the *longer* answer is the better one, because the question calls for it. The lesson should be "as long as needed", not "short".

## Measuring it

Track average length on a fixed set of prompts, next to a check that the needed facts are still present. Length on its own is a bad target. A model that answers every question with "Yes." would score perfectly.
