---
title: 4-bit vs 8-bit models: which should you run?
description: Half the memory or a little more accuracy. When the difference matters, and how to test it on your own work.
topic: local-ai
published: 2026-12-31
---

If you have settled on a model, the next question is which file to download. For most people it comes down to these two.

## The numbers for an 8B model

| | 8-bit | 4-bit |
| --- | --- | --- |
| Weights | about 8.5 GB | about 5 GB |
| Comfortable card | 12 GB | 8 GB |
| Compared with 16-bit | Nearly identical | Slightly worse |

## Choose 4-bit when

- it is the difference between fitting on your graphics card and not. Falling back to system memory costs far more in speed than 4-bit costs in quality.
- you do everyday work: drafting, summarizing, chatting.
- it lets you run a larger model. A 14B in 4-bit takes about as much memory as an 8B in 8-bit and is normally the better choice.

## Choose 8-bit when

- you have the memory to spare
- the task punishes small slips: code, arithmetic, extracting exact values
- you work in a language with less training data behind it
- the model is small. At 1B to 3B, 4-bit is a bigger sacrifice.

## In between

You aren't limited to two. `Q5_K_M` and `Q6_K` files exist for many models, and 6-bit is very close to 8-bit while noticeably smaller. If 8-bit just misses fitting, try that before dropping to 4.

## Test it properly

Judging by feel is unreliable, because answers vary from one run to the next. Instead:

1. Take thirty prompts from your real work.
2. Set temperature to 0 for both versions.
3. Compare answers side by side [without knowing which is which](/blog/blind-model-comparison/).
4. Count the cases where one is clearly better.

If you can't tell them apart in thirty tries, take the smaller one and enjoy the speed.

## One caution

"4-bit" isn't a single thing. Older simple methods such as `Q4_0` do worse than newer ones such as `Q4_K_M` at a similar size. If a 4-bit model disappoints you, check which kind it was before ruling them all out.
