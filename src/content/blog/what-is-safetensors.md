---
title: What is safetensors, and why does it matter?
description: Older model files could run code on your computer when opened. This format can't. What it is and how to convert to it.
topic: open-models
published: 2026-12-31
---

Browse the files of a model and you will usually see names ending in `.safetensors`. It is a simple format for storing weights, and the "safe" refers to a real problem.

## The problem

PyTorch models were traditionally saved with Python's pickle, giving files such as `pytorch_model.bin` or `model.pt`. Pickle doesn't only store data. It stores *instructions for rebuilding* data, and those can include running any code.

So opening a pickle file from a stranger is like running a program from a stranger. Harmful model files of this kind have been found in the wild.

## The fix

A safetensors file has a short description in JSON, listing each block of numbers with its name, type and position, followed by the numbers. There is nothing in it to run.

It is also quick. A program can read exactly the part it needs without loading the rest, so large models start faster.

## Look inside

```python
from safetensors import safe_open

with safe_open("adapter_model.safetensors", framework="pt") as file:
    for name in list(file.keys())[:5]:
        print(name, file.get_slice(name).get_shape())
```

This lists the contents without loading the whole file. It is useful when an [adapter doesn't seem to work](/blog/lora-adapter-not-working/) and you want to check its layer names.

## If you only have a .bin file

First ask whether you trust the source. If you do:

```python
import torch
from safetensors.torch import save_file

weights = torch.load("model.bin", weights_only=True, map_location="cpu")
save_file({k: v.contiguous() for k, v in weights.items()},
          "model.safetensors")
```

`weights_only=True` makes PyTorch refuse most of what makes pickle dangerous. It is the default from version 2.6, but writing it out does no harm. If tensors share memory, `save_file` will complain, and `model.save_pretrained()` handles that case for you.

## What it doesn't protect against

- **Code in the same repository.** `trust_remote_code=True` runs Python files that come with the model. The weights being safe doesn't change that.
- **Bad behavior.** A model can be stored safely and still give harmful or manipulated answers.

It solves one problem completely, and that is a good reason to insist on it. Read the [model card](/blog/how-to-read-a-model-card/) for the rest.
