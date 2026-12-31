---
title: Loss masking: training on the answers only
description: By default a model also learns to write the user's questions. Masking tells it which parts of each example count.
topic: training
published: 2026-12-31
---

A training example holds a question and an answer. Unless you say otherwise, the model is trained to predict all of it, including the question. Usually you only want it to learn the answer.

## What masking does

Each token in an example has a label, the token the model should have predicted. Setting a label to `-100` tells PyTorch to skip it. The model still reads that token as context, but isn't graded on it.

```text
tokens:  user: What is 2+2?   assistant: 4 <end>
labels:  -100 -100 -100 ...              4 <end>
```

## Why it helps

- **Focus.** If questions are long and answers short, most of the training signal would go to predicting questions.
- **Cleaner habits.** Users write with typos and half sentences. You don't want the model to practice that.
- **Clearer numbers.** Loss now measures the thing you care about.

If questions are short and answers long, the gain is small. It rarely hurts.

## With TRL

```python
training_args = SFTConfig(
    assistant_only_loss=True,
)
```

This relies on the [chat template](/blog/chat-templates/) marking where assistant text begins and ends. Not every template does, so check that yours is supported. Other libraries ask for the marker text instead, such as `<|im_start|>assistant\n`.

## Check it

This is easy to get wrong without noticing. Print one example with the masked parts hidden:

```python
batch = next(iter(trainer.get_train_dataloader()))
labels = batch["labels"][0]
print(tokenizer.decode(labels[labels != -100]))
```

You should see the assistant's text and its end marker, and nothing else.

**If it prints nothing,** the marker didn't match and the model will learn nothing. **If the end marker is missing,** the model won't learn when to stop talking, which shows up later as answers that run on.

## Conversations with several turns

Normally you train on every assistant turn. If the early replies in your data are poor and only the last is good, train on just that one. Otherwise you are teaching the poor ones as well.
