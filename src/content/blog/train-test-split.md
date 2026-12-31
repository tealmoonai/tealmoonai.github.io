---
title: Splitting data into train, validation and test
description: Why you need three groups, how large they should be, and how test answers leak into training without anyone noticing.
topic: data
published: 2026-12-31
---

If a model is tested on questions it was trained on, the score measures memory. Splitting your data keeps the test honest.

## Three groups, three jobs

- **Training:** what the model learns from.
- **Validation:** checked during training, to choose settings and decide when to stop.
- **Test:** used at the end, to judge the result.

Why not use validation for both? Because each time you choose the best of ten runs by validation score, you fit your choices to those examples. The test set stays fair because it played no part in the choosing.

## How large

With a few thousand examples, set aside 50 to 200 each for validation and test. Percentages mislead at small sizes: 10 percent of 300 is only 30, and one changed answer then moves the score by three points.

## Leaks

A random split is often not enough. Watch for:

**Near duplicates.** The same question, slightly reworded, on both sides. [Remove duplicates](/blog/remove-duplicate-training-data/) *before* splitting.

**Same source.** Ten questions written from one document share facts and wording. Keep them all in the same group. The same goes for messages from one customer, or turns from one conversation.

**Time.** If the model will handle future requests, test on the most recent data and train on the older. A random split lets it peek at the future.

**Synthetic copies.** If you generated variations of an example, they all belong with the original.

## A split by group

```python
from sklearn.model_selection import GroupShuffleSplit

splitter = GroupShuffleSplit(n_splits=1, test_size=150, random_state=7)
train, test = next(splitter.split(rows, groups=customer_ids))
```

Here `test_size` counts groups, not rows.

## Keep it fixed

Split once, save the files, and never reshuffle. If a test example has a mistake, correct it, make a note, and score older models again so that comparisons still hold.

## A warning sign

If the test score is far better than you expected, look for a leak before celebrating. Take ten test questions and search the training file for a distinctive phrase from each.
