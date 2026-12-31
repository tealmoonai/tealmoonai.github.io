---
title: What is gradient checkpointing?
description: A way to trade training time for memory by recalculating values instead of storing them. Despite the name, it doesn't save your model.
topic: training
published: 2026-12-31
---

First, the name. Gradient checkpointing has nothing to do with saving checkpoints to disk. It is a way to use less GPU memory while training.

## Where the memory goes

To work out how each weight should change, training runs the model forward, then backward. The backward pass needs intermediate results from every layer of the forward pass, so normally all of them are kept.

These are called activations. For long sequences, they can take more memory than the model.

## The trade

With gradient checkpointing, only a few of those results are kept. When the backward pass needs a missing one, it is calculated again from the nearest one that was saved.

You use much less memory for activations and pay by doing part of the forward pass twice. Training typically takes something like 20 to 30 percent longer, though it depends on your setup.

## Turning it on

```python
training_args = SFTConfig(
    gradient_checkpointing=True,
    gradient_checkpointing_kwargs={"use_reentrant": False},
)
```

Loading the model with `use_cache=False` avoids a warning. That cache speeds up generating text and is no use in training.

## When to use it

- You get [out of memory errors](/blog/out-of-memory-errors/) and don't want shorter sequences.
- It would let you raise the real batch size, which can win back some of the lost time.

If everything already fits, leave it off. It makes nothing better except memory.

## Does it change the result?

No. The recalculated values are the same, so the model learns the same thing. Dropout, which switches parts off at random, is handled by saving the random state so that the second calculation matches the first.

## A common trap

With LoRA, you may see an error saying no inputs require gradients. The frozen embedding layer gives checkpointing nothing to follow. This usually fixes it:

```python
model.enable_input_require_grads()
```

Recent training libraries do this for you, and so do helpers such as PEFT's `prepare_model_for_kbit_training`.
