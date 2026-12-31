---
title: LLM benchmarks explained: what the scores mean
description: MMLU, GSM8K, HumanEval, arenas: what each one tests, why scores can mislead, and how much weight to give them.
topic: evaluation
published: 2026-12-31
---

Every model release comes with a table of scores. Here is what the common names stand for.

| Benchmark | Tests |
| --- | --- |
| MMLU, MMLU-Pro | Multiple choice knowledge across school and professional subjects |
| GSM8K | School math word problems |
| MATH | Competition math |
| HumanEval, MBPP | Writing short Python functions |
| SWE-bench | Fixing real issues in real code projects |
| IFEval | Following checkable instructions, such as "use under 50 words" |
| GPQA | Hard science questions |
| Arena rankings | People voting between two anonymous answers |

## Why scores mislead

**Leaks.** Benchmark questions are on the public web, and so is training data. A model may have seen the answers. Older benchmarks suffer most.

**Ceilings.** Once the best models all score above 90 percent, the remaining differences are partly mistakes in the questions.

**Different setups.** How many examples were in the prompt? Was the model allowed to think first? Was the best of several tries counted? Two scores from two sources often can't be compared.

**Narrow tests.** Multiple choice is not conversation. A model can score high and be unpleasant to use.

**Votes reward charm.** In arenas, longer and better formatted answers tend to win, even when they are no more correct.

## How to use them

- **To make a shortlist.** Scores are good at ruling out models that are far behind.
- **For models of similar size.** Comparing an 8B with a 70B tells you little new.
- **With an eye on the relevant one.** If you follow strict formats, IFEval says more than MMLU.
- **From independent sources** where possible, run with the same setup.

A difference of one or two points means nothing for your project.

## What to use instead

Your own [test set](/blog/build-a-test-set/). Fifty examples of your real work beat any public benchmark for choosing between three models, and nobody can have trained on them.

## A note on us

We haven't published benchmark scores for Wind F1. If we do, we will say exactly how they were measured, so that others can repeat it.
