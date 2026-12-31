---
title: Why long chats use more memory: the KV cache
description: A model takes notes on every token it reads, and the notes add up. The math, with a real example, and ways to keep it down.
topic: local-ai
published: 2026-12-31
---

You load a model and have 2 GB to spare. Twenty minutes into a chat, it runs out of memory. The weights didn't grow. The KV cache did.

## What it is

To write each new token, the model looks back at all the earlier ones. Working out its view of them again every time would be painfully slow. So it stores two sets of numbers for each token, called keys and values, and reuses them. That store is the KV cache.

It grows by the same amount with every token, whether you wrote it or the model did.

## The math

```text
bytes per token = 2 * layers * kv_heads * head_size * bytes per number
```

For Qwen3-8B, which has 36 layers, 8 KV heads and a head size of 128, in 16-bit:

```text
2 * 36 * 8 * 128 * 2 = 147,456 bytes
```

About 0.15 MB per token. That gives:

| Context | Cache |
| --- | --- |
| 4,000 tokens | 0.6 GB |
| 8,000 | 1.2 GB |
| 32,000 | 4.7 GB |
| 128,000 | 19 GB |

You will find these numbers for any model in its `config.json`.

## Many tools reserve it up front

If you set a context of 32,000, some programs claim the full 4.7 GB at the start, even for a one-line question. If a model won't load, lowering this setting is often all you need.

## Keeping it down

- **Set the length you need,** not the maximum.
- **Quantize the cache.** Many tools can store it in 8-bit, halving the size with little effect.
- **Start new chats.** Old messages cost memory and also distract the model.
- **Summarize.** Replace early messages with a short summary once a chat gets long.
- **Choose a suitable model.** Those with fewer KV heads, or attention that only looks back a limited distance, need much less.

## It gets slower as well

Each new token looks at the entire cache, so replies slow down as it fills. If a long chat feels sluggish, that isn't your imagination.

A larger window isn't automatically better, either. Models tend to use information in the middle of a very long prompt less reliably. More in [what is a context window](/blog/what-is-a-context-window/).
