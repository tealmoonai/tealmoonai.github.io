---
title: Overfitting in language models: signs and fixes
description: When a model remembers your examples instead of learning from them. How to spot it in the charts and in the answers.
topic: training
published: 2026-12-31
---

An overfitted model has learned your dataset rather than your task. It is like a student who memorized last year's exam: flawless on those questions, lost on new ones.

## Signs in the numbers

Training loss keeps dropping while validation loss levels off and starts to rise. The point where they separate is roughly where learning turned into memorizing.

If you have no validation set, you can't see this, which is the best argument for having one.

## Signs in the answers

- Names, phrases or whole sentences from your data appear where they don't fit.
- Every answer opens the same way.
- Rewording a question slightly makes the quality fall sharply.
- The model gives a trained answer to a question that merely resembles one it knows.

A quick check: take ten training questions and rewrite them in different words. A model that learned the task answers both versions well.

## Fixes, best first

1. **More varied data.** Not simply more. Five hundred different situations beat two thousand copies of one. Removing [near duplicates](/blog/remove-duplicate-training-data/) helps for the same reason.
2. **Stop earlier.** Use the checkpoint from before validation loss climbed.
3. **Lower the capacity.** Try a smaller [LoRA rank](/blog/lora-rank/).
4. **Lower the learning rate.**
5. **Add a little dropout or weight decay.** A LoRA dropout of 0.05 is common. This is a small help, not a cure.

## Is it always bad?

Before a real run, overfitting on purpose is a good test. Train on 20 examples until the model repeats them exactly. If it can't, something in your pipeline is broken: the template, the masking or the learning rate.

And if a model must produce fixed text word for word, such as a legal notice, memorizing sounds attractive. Insert that text with code instead. It will be right every time.

## A privacy note

Memorized data can come back out. If examples include names, addresses or account details, an overfitted model is more likely to reveal them to someone. [Remove personal data](/blog/remove-personal-data/) before training rather than relying on the model to keep a secret.
