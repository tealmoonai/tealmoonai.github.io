---
title: How to choose a model to fine-tune
description: Leaderboards are the least useful part of the decision. Check license, size, language and tooling first, then test on your own task.
topic: fine-tuning
published: 2026-12-31
---

New open models appear all the time, and it is tempting to pick whichever is at the top of a chart. A better way is to rule models out quickly, then test the two or three that are left.

## 1. License

Read it before anything else, because it can end the discussion. Check commercial use, any limits on who may use it, whether you must credit it, and what applies to models you make from it. See [model licenses](/blog/model-licenses/).

## 2. Size

Work backwards from where the model will run. As a rough guide, the weights alone need about:

| Parameters | 16-bit | 4-bit |
| --- | --- | --- |
| 1B | 2 GB | 0.5 GB |
| 4B | 8 GB | 2 GB |
| 8B | 16 GB | 4 GB |
| 32B | 64 GB | 16 GB |

Leave room on top for the context and for overhead. Pick the smallest model that might do the job; you can always go up.

## 3. Language

Test your languages directly. A model can list a language as supported and still be clumsy in it. Write ten prompts the way your users would, and have a fluent speaker read the answers.

## 4. Tooling

Check that your training library and the tool you will serve with both support the model's architecture. A brand new design may need development versions of everything, and you will spend your time on that instead of on your data.

## 5. Base or instruct

Decide which you need before comparing, since they aren't alike. We explain the choice in [base models vs instruct models](/blog/base-model-vs-instruct-model/).

## 6. Your own test

Now run your remaining candidates on thirty to fifty real examples, each with the same well-written prompt. Look at the kinds of mistakes, not just the count. A model that has the right content in the wrong format is a good candidate for fine-tuning. One that misunderstands the task is not.

## Then stop looking

A slightly better model will come out next month. Because your dataset and tests carry over, switching later is a matter of training again. Choose, build, and revisit when there is a reason.
