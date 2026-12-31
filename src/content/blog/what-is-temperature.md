---
title: What does temperature do in a language model?
description: Temperature controls how much chance goes into each word. What it really changes, and what to set it to for common jobs.
topic: using-models
published: 2026-12-31
---

A model doesn't choose words directly. For each step it gives every possible next token a probability, and then one is drawn. Temperature reshapes those probabilities before the draw.

## An example

After "The sky is", the options might look like this:

| Token | Temp 0.5 | Temp 1.0 | Temp 1.5 |
| --- | --- | --- | --- |
| blue | 89% | 65% | 52% |
| clear | 8% | 20% | 24% |
| falling | 2% | 10% | 15% |
| velvet | 1% | 5% | 9% |

Low temperature sharpens the lead of the favorite. High temperature gives outsiders a better chance. At 1.0 the model's own probabilities are used unchanged. At 0, most tools simply take the top token each time.

## What to set

- **0 to 0.3:** extracting data, sorting, code, anything with one right answer
- **0.5 to 0.8:** general chat and writing
- **0.9 to 1.2:** brainstorming, names, fiction

Above about 1.3, most models start losing coherence.

## What it doesn't do

**It doesn't make a model more truthful.** At 0 the model gives its single most likely answer. If that answer is wrong, you get the same wrong answer every time, which can look like confidence.

**It isn't a creativity dial, quite.** It adds chance. For better ideas, a more specific prompt usually does more.

**Zero doesn't guarantee identical output.** Tiny differences in how a GPU orders its sums can tip a close call. It is nearly repeatable, not perfectly so.

## With other settings

Temperature is often combined with [top-p](/blog/top-p-and-top-k/), which removes the unlikely options altogether. Adjust one at a time, or you won't know which made the difference.

## Test with the setting you will use

If your product runs at 0.7, test at 0.7, and run each prompt several times. An answer that is right once out of five is a different problem from one that is always wrong, and a single run can't tell them apart.
