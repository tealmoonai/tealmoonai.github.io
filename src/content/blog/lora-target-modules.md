---
title: LoRA target modules: which layers to train
description: q_proj, v_proj, down_proj: what these names mean and which of them your adapter should be attached to.
topic: lora
published: 2026-12-31
---

An adapter isn't attached to the whole model at once. You choose which kinds of layers get one, using a list called `target_modules`.

## The names

In Llama-style models, including Qwen and Mistral, each block has seven main layers:

| Name | Part | Job |
| --- | --- | --- |
| `q_proj` | Attention | What each token is looking for |
| `k_proj` | Attention | What each token offers |
| `v_proj` | Attention | What gets passed along |
| `o_proj` | Attention | Combines the results |
| `gate_proj` | Feed-forward | Decides what to let through |
| `up_proj` | Feed-forward | Expands the representation |
| `down_proj` | Feed-forward | Brings it back to size |

Other model families use different names, so check before copying a config.

## Which to pick

The original LoRA paper focused on attention layers, and older guides often list only `q_proj` and `v_proj`. Today, attaching to all seven is a common default, and tends to give better results for the same total number of trained parameters.

It is what Wind F1 does. You can see the list in its `adapter_config.json`.

If memory is tight, lower the rank before removing layers.

## Finding the names

```python
from torch import nn

names = {
    name.split(".")[-1]
    for name, module in model.named_modules()
    if isinstance(module, nn.Linear)
}
print(names)
```

With PEFT you can also write `target_modules="all-linear"`, which selects every linear layer except the output layer.

## The output layer and embeddings

`lm_head` and the embedding table are usually left out. Include them if you add new tokens to the vocabulary, because those tokens start out untrained and need to learn something. PEFT has a separate setting, `modules_to_save`, for layers to train in full, and `trainable_token_indices` for training only particular tokens.

Training these in full makes the adapter much larger. If your adapter comes out at several gigabytes instead of a few hundred megabytes, look here first.

## Rarely the thing to tune

Once you target all the linear layers, there is little to gain by experimenting further. Spend that time reading your training examples.
