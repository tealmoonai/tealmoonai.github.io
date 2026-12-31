---
title: Removing duplicates from training data
description: Exact copies are easy. Near copies do the real damage. Three ways to find them, and when repetition is fine.
topic: data
published: 2026-12-31
---

A duplicated example is an example with extra weight. If one answer appears forty times, the model sees it forty times each epoch and learns it by heart, while everything else gets a single look.

There is a second problem. If copies fall on both sides of your [train and test split](/blog/train-test-split/), your test scores will be too good to be true.

## Level 1: exact copies

Normalize first, since `Hello ` and `hello` should count as the same:

```python
import re

def normalize(text):
    return re.sub(r"\s+", " ", text.lower()).strip()

seen, unique = set(), []
for example in examples:
    key = normalize(example["question"] + example["answer"])
    if key not in seen:
        seen.add(key)
        unique.append(example)
```

## Level 2: nearly the same text

Templates cause these: "Your order 1182 has shipped" and "Your order 1190 has shipped". Replacing numbers, dates and names with placeholders before comparing catches many.

For the rest, MinHash compares the overlap of short word sequences and copes with large datasets. The `datasketch` library in Python does this. A similarity of about 0.8 is a common cut-off.

## Level 3: same meaning, different words

"How do I reset my password?" and "I forgot my login, help". Turn each question into an embedding, a list of numbers representing its meaning, and look for very close neighbors.

Be careful here. Different phrasings of one question are often *useful*, because they teach the model to handle variety. What you want to limit is how many examples share the same answer.

## What to keep

When you find a group, don't keep whichever comes first. Keep the best written, or the most recent if a policy has changed. If a question is truly common, keep several wordings of it and cap the group at five or ten.

## Look before you delete

Sort the groups by size and read the ten biggest. They often reveal something about your source, such as an automatic reply that was never meant to be in there, and one rule can then remove hundreds of rows.
