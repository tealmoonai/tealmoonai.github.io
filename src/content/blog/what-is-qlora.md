---
title: What is QLoRA?
description: QLoRA trains an adapter on top of a model squeezed into 4-bit. It is how an 8B model fits on one ordinary graphics card for training.
topic: lora
published: 2026-12-31
---

QLoRA is [LoRA](/blog/what-is-lora/) with one more saving: the frozen base model is stored in 4-bit numbers instead of 16-bit. The adapter is still trained at higher precision.

## Why that is allowed

The base model isn't being trained, only read. Reading works well enough with rounded numbers. During each step, the 4-bit weights are expanded to 16-bit for the calculation and the expanded copy is discarded.

The adapter's own weights stay at full or half precision because training makes tiny adjustments, and rounding would erase them.

## What it saves

For an 8-billion-parameter model:

| | Size of frozen weights |
| --- | --- |
| 16-bit | about 16 GB |
| 4-bit | about 4 to 5 GB |

You still need memory for the adapter, its optimizer state and the data in flight. Even so, training an 8B model on a card with 12 to 16 GB becomes realistic with short sequences and small batches.

## A typical setup

```python
import torch
from transformers import AutoModelForCausalLM, BitsAndBytesConfig

config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_use_double_quant=True,
    bnb_4bit_compute_dtype=torch.bfloat16,
)
model = AutoModelForCausalLM.from_pretrained(
    "Qwen/Qwen3-8B-Base", quantization_config=config
)
```

`nf4` is a 4-bit format designed for the way model weights are usually spread. Double quantization compresses the scaling numbers too, for a small extra saving.

## The costs

- **Speed.** Expanding weights at every step takes time. If plain LoRA fits in your memory, it is usually faster.
- **A little accuracy.** The base is slightly degraded. For most tasks the effect is hard to see, but test it.
- **Merging needs care.** Merge into the 16-bit version of the base, not the 4-bit one, and test the result. See [merging an adapter](/blog/merge-a-lora-adapter/).

## In practice

We trained Wind F1 this way: a 4-bit Qwen3-8B Base with a rank 32 adapter. It is a good place for a small team to start, because the limit becomes the quality of your examples and not the size of your hardware.
