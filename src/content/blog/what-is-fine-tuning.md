---
title: What is fine-tuning? A plain explanation
description: Fine-tuning continues a trained model's education on your own examples. Here is what it changes, what it doesn't, and how a project runs.
topic: fine-tuning
published: 2026-12-31
---

Fine-tuning means taking a language model that has already been trained and training it a little more, on a smaller set of examples chosen for a purpose. The model keeps most of what it knew. What shifts is how it tends to respond.

## Why start from a trained model

Training a language model from nothing takes a huge amount of text and computing power. That first stage, called pretraining, teaches grammar, facts, reasoning patterns and code. All of it is useful whatever you plan to build.

Fine-tuning reuses that work. You show the model hundreds or thousands of examples of the behavior you want, and its weights are nudged so that behavior becomes more likely.

## What it changes well

- **Tone and format.** Short answers, a house style, or output that always follows one structure.
- **Task habits.** Sorting tickets into your categories, or writing summaries the way your team writes them.
- **Vocabulary.** Using the terms of a field in the way people in that field do.

## What it changes badly

Fine-tuning is a poor way to load facts that need to be exact or up to date. A model may absorb some of them, but it can't tell you where they came from, and they go stale. For that, give the model the documents when it answers. We compare the two in [fine-tuning vs RAG](/blog/fine-tuning-vs-rag/).

## The usual stages

1. **Choose a base.** Pick a model with a suitable license and size.
2. **Prepare examples.** Usually conversations: a question and the answer you wish the model had given.
3. **Train.** Most small teams train a [LoRA adapter](/blog/what-is-lora/), a small add-on file, and leave the original weights alone.
4. **Compare.** Ask the old and new models the same unseen questions.
5. **Repeat.** The first round mostly teaches you what is wrong with your data.

## A real example

Our first model, [Wind F1 8B Crisp](/models/), followed this path. It starts from Qwen3-8B Base, which continues text but was never taught to hold a conversation. Supervised fine-tuning on chat examples taught it to do that. A second stage, [preference tuning](/blog/what-is-dpo/), pushed it toward direct answers over wordy ones.

## Do you need it?

Often not at first. Try a clear prompt with two or three examples in it. If that gets you most of the way but the model keeps slipping, or the prompt has grown to several pages, fine-tuning is worth a look. Our list of [reasons not to fine-tune](/blog/when-not-to-fine-tune/) is a good next stop.
