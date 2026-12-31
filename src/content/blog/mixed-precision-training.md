---
title: fp16, bf16 and mixed precision
description: What the number formats in your training config mean, which to choose, and why one of them needs extra protection.
topic: training
published: 2026-12-31
---

Computers store decimal numbers with a limited number of bits. Fewer bits means less memory and faster math, but coarser numbers.

## The formats

| Format | Bytes | Range | Detail |
| --- | --- | --- | --- |
| fp32 | 4 | Very wide | Fine |
| bf16 | 2 | Very wide | Coarse |
| fp16 | 2 | Narrow | Medium |

fp16 and bf16 are the same size but spend their bits differently. fp16 keeps more detail and can't hold anything above 65,504. bf16 covers about the same range as fp32, with less detail.

## Why "mixed"

Doing everything in 16-bit would lose the tiny updates that training depends on. So the heavy matrix math runs in 16-bit, while sensitive parts, such as sums and the stored copy of the trained weights, stay in 32-bit.

## Which to choose

**Use bf16 if your hardware supports it.** NVIDIA cards from the RTX 30 series and A100 onward do. Its wide range makes overflow unlikely, and it needs no special care.

```python
bf16=torch.cuda.is_bf16_supported(),
fp16=not torch.cuda.is_bf16_supported(),
```

**Use fp16 on older cards**, such as the T4 found in free notebooks. Very small gradients can vanish to zero in fp16, so trainers multiply the loss by a large number and divide it back out later. This is called loss scaling, and libraries do it for you.

## When things go wrong

- **Loss turns to `nan` in fp16.** Something overflowed. Lower the learning rate, or switch to bf16.
- **"Attempting to unscale FP16 gradients."** The trained weights are themselves stored in fp16. Convert the trainable ones to fp32.
- **Slow and memory-hungry.** Check that the model wasn't loaded in fp32 by default. Set the data type when you load it.

## Not the same as quantization

4-bit and 8-bit formats go further and are mainly for storing frozen weights, or for running a finished model. See [what is quantization](/blog/what-is-quantization/). A typical QLoRA run uses both: 4-bit for storage, and bf16 for the math.
