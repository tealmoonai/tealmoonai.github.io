---
title: DPO beta: how far to let the model move
description: Beta decides how closely a model stays to where it started. What high and low values do, and which numbers to watch in training.
topic: preference-tuning
published: 2026-12-31
---

DPO pulls a model toward preferred answers while a frozen reference copy holds it back. Beta sets the strength of that hold.

## High and low

- **Higher beta** (0.3 to 0.5) keeps the model near the reference. Changes are gentle.
- **Lower beta** (0.01 to 0.05) lets it move further to satisfy the pairs. Changes are stronger, and so is the chance of damage.

It is easy to get backwards: lower means more change. The usual starting point is **0.1**.

## Learning rate comes first

Beta shapes what the model is aiming for. The learning rate and number of steps decide how quickly it gets there. In a short run, those two often matter more. Get them reasonable before touching beta. DPO usually needs a far lower [learning rate](/blog/learning-rate/) than supervised training.

## What to watch

Training libraries log more than loss. These are the useful ones:

**Rewards accuracy.** How often the model favors the chosen answer more than the reference does. It starts around 0.5 and should rise. If it reaches 1.0 almost at once, the pairs are too easy and there may be a giveaway such as length.

**Rewards margin.** The gap between chosen and rejected. It should grow steadily, not shoot up.

**Log probabilities of the chosen answers.** They commonly fall a little. That surprises people, but DPO only cares about the gap between the two sides. If they fall *a lot*, the model is becoming less likely to say anything in your data, good or bad, and quality tends to follow.

## Adjusting

| What you see | Try |
| --- | --- |
| Answers barely changed | More steps, then lower beta |
| The habit is exaggerated | Fewer steps, higher beta |
| Odd or broken text | Lower learning rate, higher beta |

## Stop early and compare

Save several checkpoints and read them side by side on the same prompts. The best one is often earlier than you would think. Preference tuning tends to go from "better" to "too much" quite quickly, and no number in the log marks the moment. We list the signs in [when preference tuning goes wrong](/blog/preference-tuning-gone-wrong/).
