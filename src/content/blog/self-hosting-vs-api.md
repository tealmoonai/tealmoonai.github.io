---
title: Self-hosting a model vs using an API
description: Control against convenience. How the costs behave, what each side leaves to you, and a sensible order to try them in.
topic: teams
published: 2026-12-31
---

You can rent answers from a provider or run a model yourself. Both are reasonable. The mistake is choosing for only one reason.

## Side by side

| | API | Self-hosted |
| --- | --- | --- |
| Start | Minutes | Days to weeks |
| Cost | Per token | Per hour of hardware |
| Best models | Yes | Open models only |
| Data | Goes to the provider | Stays with you |
| Changes | Provider decides | You decide |
| At 3 a.m. | Their problem | Yours |

## How costs behave

An API costs nothing when nobody uses it. A server costs the same day and night.

So usage pattern matters more than total volume. A steady flow of work, or large overnight batches, suits your own hardware. A tool used by twelve people during office hours doesn't. Include staff time as well, because someone has to update, watch and fix it.

## Good reasons to self-host

- Data that may not leave your premises
- No reliable internet: factories, ships, remote clinics
- A small tuned model doing one task all day
- You need the model to stay *exactly* the same for years
- Very short response times

## Weak reasons

- "It's free." The model is. The rest isn't.
- "It's more secure." Only if you secure it well.
- "We don't want to depend on anyone." You will depend on whoever sets it up.

## Middle paths

**Hosted open models.** A provider runs an open model for you. You keep the freedom to move it later.

**Rented graphics cards.** Your setup on their hardware, by the hour. Good for trying things out.

**Private cloud.** A model inside your own cloud account, with your existing security rules.

## A sensible order

1. Prove the idea with an API and data that isn't sensitive.
2. Build your [test set](/blog/build-a-test-set/).
3. Try open models on it. Is one good enough, perhaps after fine-tuning?
4. If so, compare the costs with your real usage.

Put the model behind a thin layer in your own code, so that switching means changing an address and not rewriting your product. Many [serving tools](/blog/local-llm-tools-compared/) follow the same request format, which makes that easier.
