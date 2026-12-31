---
title: Top-p, top-k and min-p explained
description: Three ways to stop a model from picking strange words, how they differ, and settings that work.
topic: using-models
published: 2026-12-31
---

At every step, a model gives some probability to every token it knows, tens of thousands of them. Nearly all make no sense, but together the unlikely ones add up. Draw often enough and you will hit one. These settings cut them off first.

## Top-k: keep a fixed number

`top_k=40` keeps the 40 most likely tokens and drops the rest.

It is simple, but blind to context. After "Barack", there is really one good option, and 40 is far too many. At the start of a story there may be hundreds, and 40 is too few.

## Top-p: keep a share

`top_p=0.9` sorts the tokens and keeps the smallest group whose probabilities add up to 90 percent.

This adapts. When the model is sure, the group might be a single token. When it isn't, the group might be hundreds. It is also called nucleus sampling.

## Min-p: keep what is close to the best

`min_p=0.05` keeps any token at least 5 percent as likely as the top one. If the favorite has 60 percent, the bar is 3 percent. If the favorite has 10, the bar is 0.5.

It holds up better at high [temperatures](/blog/what-is-temperature/), which makes it popular for creative writing. Many local tools have it, though not all hosted services do.

## What to use

| Job | Temperature | Filter |
| --- | --- | --- |
| Exact answers | 0 | Doesn't matter |
| Chat | 0.7 | top_p 0.9 |
| Creative writing | 1.0 | min_p 0.05 |

Check the model's page too. Many publishers list the values they tested with. For Wind F1, the example uses temperature 0.7 and top-p 0.9.

## Don't stack them

Using all three at once is allowed and makes results hard to reason about. Choose one filter along with temperature, and turn the others off: `top_k=0`, `top_p=1.0` or `min_p=0`.

Check the defaults as well. Some tools quietly apply `top_k=40` or `50`, so the same prompt can behave differently in two programs with what looks like the same setup.

## If text still goes wrong

When output drifts into nonsense, lower the temperature before tightening filters. When it [repeats itself](/blog/stop-repetition/), the filters may be too tight already.
