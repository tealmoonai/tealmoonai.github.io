---
title: How to build a preference dataset
description: Good pairs differ in one way that matters. Where to get them, how many you need, and the hidden patterns that spoil them.
topic: preference-tuning
published: 2026-12-31
---

A preference dataset is a list of prompts, each with a better and a worse answer. The model learns from the *difference* between the two, so that difference is what you are really designing.

## Decide what you are teaching

Write one sentence: "prefer answers that start with the solution", for example. If a pair doesn't show that, it doesn't belong. Trying to teach six qualities in a few hundred pairs teaches none of them clearly.

## Where pairs come from

- **Your model's own mistakes.** Generate an answer, then edit it into a better one. The two stay close, so the lesson is precise.
- **Several samples.** Generate four answers to a prompt and have someone pick the best and the worst.
- **User feedback.** Useful, but noisy. A thumbs down may mean the answer was wrong, slow, or simply unwelcome. Get [permission](/privacy/) to use it.
- **Public datasets.** A quick start. Read a sample first, because their idea of "better" may not be yours.

## How many

Behavior can shift noticeably with several hundred clear pairs. A couple of thousand is comfortable for a style goal. Wind F1 used 2,500.

## Hidden patterns to look for

The model takes the easiest route to telling the sides apart. Check whether one of these gives it away:

| Pattern | What gets learned |
| --- | --- |
| Chosen is always longer | Write more |
| Chosen always has bullet points | Use bullets everywhere |
| Rejected is always from a weak model | Sound like the strong one |
| Rejected is always a refusal | Never refuse |

The first is the most common, because people tend to choose longer answers. Compare the average length of both sides before training. If they are far apart and length isn't your goal, balance them.

## Make the rejected answer plausible

If it is nonsense, the model already knows not to say it, and learns nothing. The best rejected answers are ones it would really give.

## Check agreement

Have two people label the same fifty pairs without talking. If they often disagree, your rule isn't clear enough for a model to learn either. Rewrite the rule, not the labels.
