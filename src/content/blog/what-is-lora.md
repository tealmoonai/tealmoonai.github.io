---
title: What is LoRA? Small files that change big models
description: LoRA trains a small add-on in place of the whole model. How it works, with real numbers, and why it became the usual way to fine-tune.
topic: lora
published: 2026-12-31
---

LoRA stands for low-rank adaptation. Instead of changing a model's weights, you freeze them and train a small set of extra weights that sit alongside. The extra part is called an adapter.

## The idea

A language model is mostly large tables of numbers, called weight matrices. Fine-tuning normally adjusts every number in them. The insight behind LoRA is that the *adjustment* can be simple even when the matrix is huge.

So LoRA describes the adjustment using two thin matrices, usually called A and B. Multiply them together and you get something the same shape as the original, which is added on top:

```text
output = original(x) + scale * B(A(x))
```

## The numbers

Take one 4096 by 4096 matrix. It holds about 16.8 million values. A LoRA adapter of rank 32 replaces that with two matrices of 4096 by 32, about 262,000 values. That is 1.6 percent of the original.

Rank is the width of those thin matrices. A higher rank can express a more complex change and makes a bigger file. We cover picking one in [LoRA rank explained](/blog/lora-rank/).

## Why people use it

- **Less memory.** Only the adapter needs the extra bookkeeping of training.
- **Small files.** An adapter is easy to store, version and share.
- **Reversible.** Take it off and you have the original model again.
- **Swappable.** One base model can serve [several adapters](/blog/serve-multiple-lora-adapters/) for different jobs.

## What you need to run one

An adapter does nothing alone. You need the exact base model it was trained on, and then you load the adapter on top. The name of that base is written in the adapter's config file. Using a different base, even a similar one, gives poor or broken output.

If you would like a single file, you can [merge the adapter](/blog/merge-a-lora-adapter/) into the base.

## An example to look at

Wind F1 8B Crisp is published as a LoRA adapter with rank 32, for Qwen3-8B Base. The [files are on Hugging Face](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora), including the config, so you can see every setting. Our [models page](/models/) has the few lines of Python that load it.
