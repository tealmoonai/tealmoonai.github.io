---
title: How to stop a model from repeating itself
description: Loops, stock phrases and answers that never end have different causes. Find yours, then apply the right fix.
topic: using-models
published: 2026-12-31
---

"Repetition" covers several problems. Which one do you have?

## The same line over and over

Once a phrase appears twice, the model sees a pattern and continues it. Each round makes the next more likely.

- **Raise [temperature](/blog/what-is-temperature/) a little** if it is near 0. Always taking the top token makes loops much more common.
- **Add a small repetition penalty**, 1.05 to 1.1.
- **Shorten the context.** If the loop is already in the history, it feeds itself. Remove it or start over.

Small and heavily compressed models loop more. If a 2-bit or 3-bit file does it, try 4-bit.

## It answers, then keeps going

The answer is fine, and then the model writes your next question for you. That is a stopping problem, not repetition. It either wasn't told which token ends its turn, or wasn't trained to produce it.

Check that your tool stops on the marker used by the model's [chat template](/blog/chat-templates/), such as `<|im_end|>`. If you trained the model yourself, check that the end marker wasn't [masked out](/blog/loss-masking/).

## Every answer sounds alike

"Certainly! Here are some..." each time. That is a trained habit, and penalties won't shift it. Show a different style with an example in the prompt. For a lasting fix, change the training data or use [preference pairs](/blog/build-a-preference-dataset/).

## Careful with penalties

There are three kinds:

| Setting | Effect |
| --- | --- |
| Repetition penalty | Lowers any token already used |
| Frequency penalty | Lowers it more each time it is used |
| Presence penalty | Lowers it once, however often it was used |

All of them also punish repetition you *need*. Code repeats variable names. JSON repeats field names. A text about bridges has to say "bridge". Set too high, they force odd synonyms or break formats. For code and structured output, turn them off.

Some tools have a DRY setting, which only penalizes repeating whole sequences. It is gentler on ordinary writing.

## If you trained it

Loops in a model you fine-tuned often mean it was trained for too long, or that the data has many near copies. Try an earlier checkpoint before adjusting settings.
