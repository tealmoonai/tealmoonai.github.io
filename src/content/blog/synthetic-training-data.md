---
title: Synthetic training data: uses and risks
description: Using one model to write examples for another can fill gaps quickly. How to do it without copying its flaws or breaking its terms.
topic: data
published: 2026-12-31
---

Synthetic data is written by a model instead of a person. Used well, it fills gaps you can't fill otherwise. Used carelessly, it gives you a thousand versions of the same bland answer.

## Check the terms first

Many commercial AI services restrict using their output to train other models, above all competing ones. Read the terms of whatever you generate with. Open models vary as well, so check the [license](/blog/model-licenses/). Record where every synthetic example came from.

## Where it works

- **Rewording real questions.** One real question becomes five phrasings, with the same checked answer.
- **Rare cases.** You need examples of a problem that comes up twice a year.
- **Questions from documents.** Give a model a passage and ask what someone might ask about it.
- **Changing format.** Turning existing notes into conversations.

Notice that in each of these the facts come from you. The model supplies only the wording.

## Where it doesn't

Don't ask a model to invent facts about your business. It will do it fluently and wrongly, and the training will teach those inventions as truth.

## Getting variety

Ask for "100 support questions" and you will get 100 polite, tidy ones. Real people aren't tidy. Vary the request:

- who is asking, and how they feel
- how long the message is, down to three words
- whether it has typos, or is missing something important
- which topic, from a list you wrote

Generating in small batches with different settings works better than one large request.

## Filter hard

Expect to throw a lot away.

1. Remove [near duplicates](/blog/remove-duplicate-training-data/).
2. Check anything that can be checked by code, such as format or totals.
3. Read a random sample. If more than one in twenty is wrong, fix the generating prompt rather than the examples.

## Mix it, and test on real data

Keep real examples in the training set, since they carry the texture that synthetic ones lack. Most importantly, **build your [test set](/blog/build-a-test-set/) from real cases only**. A model trained and tested on the same model's writing will score well and tell you nothing about your users.
