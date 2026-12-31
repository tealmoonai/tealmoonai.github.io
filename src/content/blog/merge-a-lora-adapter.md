---
title: How to merge a LoRA adapter into its base model
description: Merging turns a base model and an adapter into one ordinary model. When to do it, the code, and the mistake that ruins the result.
topic: lora
published: 2026-12-31
---

A LoRA adapter is an addition to a model's weights, so you can do the sum once and save the answer. The merged model runs like any other, with no adapter to load.

## When to merge

Merge if:

- the tool you want to use doesn't support adapters
- you plan to convert to a format such as [GGUF](/blog/what-is-gguf/)
- you want one self-contained thing to hand over

Keep them separate if you switch between adapters, or are still training and comparing versions. A merged 8B model is about 16 GB, while an adapter is a few hundred megabytes.

## The code

```python
import torch
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer

base = AutoModelForCausalLM.from_pretrained(
    "Qwen/Qwen3-8B-Base", torch_dtype=torch.bfloat16
)
model = PeftModel.from_pretrained(base, "path/to/adapter")
model = model.merge_and_unload()

model.save_pretrained("merged-model")
AutoTokenizer.from_pretrained("path/to/adapter").save_pretrained(
    "merged-model"
)
```

Save the tokenizer too. If training changed the chat template or added tokens, the base model's tokenizer is the wrong one.

## Merge into 16-bit, not 4-bit

If you trained with [QLoRA](/blog/what-is-qlora/), the base was loaded in 4-bit. Don't merge into that copy. The adapter's small adjustments get rounded away, and you are left with lower quality than you tested.

Load the original 16-bit base as above, merge there, and quantize afterwards if you need a smaller file.

## Check the result

The merged model should give almost the same answers as the pair did. Test it:

1. Pick ten prompts.
2. Generate from base plus adapter with sampling turned off.
3. Do the same with the merged model.
4. Read them side by side.

Small differences are normal, more so after QLoRA, since the adapter was trained against a slightly different base. Broken or generic answers mean the wrong base, a missing tokenizer file, or an adapter that never loaded.

## Keep the adapter

Don't delete it after merging. It is small, it records exactly what you trained, and you will need it if you want to train further.
