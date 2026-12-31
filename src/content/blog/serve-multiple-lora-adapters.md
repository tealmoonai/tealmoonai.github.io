---
title: One base model, many LoRA adapters
description: Serving five tuned models doesn't have to take five times the memory. How adapter swapping works and what to watch for.
topic: lora
published: 2026-12-31
---

Say you need one model for support replies, one for tagging and one for summaries. As three merged 8B models in 16-bit, that is around 48 GB of weights. As one base with three adapters, it is about 17 GB.

## How it works

The base weights are loaded once. Each adapter is a small set of extra matrices kept beside them. A request says which adapter it wants, and the server adds that adapter's contribution as the tokens go through.

Good servers can mix requests for different adapters in the same batch, so the GPU stays busy even when each adapter gets little traffic.

## With PEFT, for testing

```python
model = PeftModel.from_pretrained(base, "support", adapter_name="support")
model.load_adapter("tagging", adapter_name="tagging")

model.set_adapter("tagging")
```

This is handy in a notebook. It handles one adapter at a time, so it isn't built for real traffic.

## With vLLM, for serving

```bash
vllm serve Qwen/Qwen3-8B-Base \
  --enable-lora \
  --max-lora-rank 32 \
  --lora-modules support=./support tagging=./tagging
```

Clients then ask for `support` or `tagging` as the model name.

## The rules

- **Same base for all.** Every adapter has to be trained on the exact model being served.
- **Set the maximum rank** to your largest adapter. Going higher wastes memory.
- **Check the templates.** If adapters were trained with different [chat templates](/blog/chat-templates/), each request must use the right one. The server may apply a single default.
- **Layers trained in full may not be supported.** Adapters that include a new output layer or extra tokens often need merging instead.

## The cost

Requests with an adapter are a little slower than the plain base, because there is more to calculate. If a single adapter takes nearly all your traffic, [merging it](/blog/merge-a-lora-adapter/) is simpler and quicker.

## Why it suits small teams

You can release a change to one task without touching the others, and undo it by switching a name. It also makes small, single-purpose adapters practical, and those are easier to test than one model trained to do everything.
