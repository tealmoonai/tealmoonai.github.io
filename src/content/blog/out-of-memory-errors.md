---
title: Fixing CUDA out of memory errors in training
description: What fills the GPU while you fine-tune, and the changes to make in order, from free to costly.
topic: training
published: 2026-12-31
---

"CUDA out of memory" means the GPU was asked for more than it has. Before changing anything, look at *when* it happens.

- **While loading:** the weights don't fit.
- **On the first step:** the batch or sequence is too large.
- **After many steps:** a long example turned up, or something is holding on to memory.

## Fixes, in order

**1. Lower the batch, raise accumulation.** Going from 4 examples to 1 with four [accumulation steps](/blog/batch-size-and-gradient-accumulation/) gives almost the same training for much less memory.

**2. Limit the sequence length.** Memory grows with length. Look at your data first: if 95 percent of examples are under 1,000 tokens, a limit of 4,096 only serves the outliers. Drop or split those rather than cutting off their answers.

**3. Turn on [gradient checkpointing](/blog/gradient-checkpointing/).** A large saving, and training gets somewhat slower.

**4. Load the base in 4-bit.** With [QLoRA](/blog/what-is-qlora/), the weights of an 8B model go from about 16 GB to about 5.

**5. Use an 8-bit optimizer.** This matters most in full fine-tuning. With LoRA, the optimizer is already small.

**6. Lower the LoRA rank, or use a smaller model.**

## If it fails late in the run

Sort your data so the longest examples come first for a test run. If it survives the first few batches, length won't be what kills it at hour three.

If memory climbs slowly, look for something being kept by accident. Collecting `loss` in a list, instead of `loss.item()`, keeps the whole calculation behind each value.

## Fragmentation

Sometimes the message shows that plenty is reserved but not in use. The free memory is there but in pieces. This can help:

```bash
export PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True
```

## In notebooks

After an error, the old model may still be on the GPU. Deleting the variable is often not enough, because the error itself holds a reference to it. Restart the kernel. Then check with `nvidia-smi` that nothing else is using the card, including your desktop and a forgotten notebook in another tab.
