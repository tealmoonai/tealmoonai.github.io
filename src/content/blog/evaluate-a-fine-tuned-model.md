---
title: How to tell if your fine-tuned model is better
description: Compare against the right baseline, look for what got worse, and decide with evidence instead of a good feeling.
topic: evaluation
published: 2026-12-31
---

After days of work, a new model always looks good. You try a few prompts, the answers are nice, and you want to ship it. Here is how to find out whether you should.

## Compare against the right thing

The baseline is the **original model with your best prompt**, not the original with no help. If a good prompt gets most of the way, you want to know.

Use the same questions, the same settings and the same scoring for both.

## Look at three things

**1. The task.** Run your [test set](/blog/build-a-test-set/). Score with code where possible: is the label right, does the JSON parse, is the date correct? For open answers, use [people](/blog/human-evaluation/) or a [model as judge](/blog/llm-as-a-judge/).

**2. What it used to do.** Try twenty general prompts. Has it become worse at things you didn't train? See [catastrophic forgetting](/blog/catastrophic-forgetting/).

**3. The edges.** Empty input, very long input, the wrong language, an off-topic question, a rude one.

## Count wins and losses

Averages hide things. Going from 80 to 84 percent might mean four more right out of a hundred. It might also mean fourteen fixed and ten newly broken, which is a very different model.

| | New right | New wrong |
| --- | --- | --- |
| **Old right** | 70 | 10 |
| **Old wrong** | 14 | 6 |

Read all ten of the newly broken ones. They tell you more than the score.

## Is the difference real?

With 50 questions, a gap of two or three is mostly luck. As a rough guide, a score near 80 percent on 100 questions could easily be off by 8 points either way. For small gains you need more questions, or several runs.

## Decide beforehand

Write this down before you look at results: "We ship if the task score rises by at least 5 points and nothing in the edge cases gets worse." It is surprisingly hard to be objective afterwards.

## Then try it for real

A test set is a sample of what you thought of. Release to a few people, collect what goes wrong, and add those cases to the test. Each round makes it a better picture of reality.
