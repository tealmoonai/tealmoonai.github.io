---
title: Model licenses in plain language
description: Apache, MIT, community licenses, non-commercial: what each kind allows and the clauses to look for before you build.
topic: open-models
published: 2026-12-31
---

"Free to download" says nothing about what you may do next. That is in the license. This is an overview, not legal advice, and terms change, so read the current text for your model.

## The main kinds

**Permissive: Apache 2.0 and MIT.** Use it commercially, change it, share it. Keep the license and copyright notice. Apache 2.0 also includes a patent grant and asks you to state what you changed. Qwen3 and many Mistral models use Apache 2.0.

**Company licenses.** Written by the publisher, such as those for Llama and Gemma. Usually fine for commercial use, with conditions attached.

**Non-commercial or research only.** You may study and experiment. Using it in a business is not allowed, and that can include internal tools.

**Responsible AI licenses (RAIL).** Broad use is allowed, with a list of forbidden purposes that must be passed on to your users.

## Clauses to look for

- **Size limits.** Some require a separate agreement once you pass a certain number of users.
- **Naming.** You may have to show a credit such as "Built with", or put the original name in your model's name.
- **Use of outputs.** Some restrict training other models on what this one writes.
- **Region.** A few exclude certain countries.
- **Passing on terms.** Must your users accept the same conditions?

## Fine-tuning doesn't reset it

A model you tune is based on the original, so the original's license still applies. The same goes for a [LoRA adapter](/blog/what-is-lora/), which is useless without its base. Your training data adds [terms of its own](/blog/dataset-licenses/).

When licenses combine, assume the strictest one wins.

## Before you build

1. Find the license file itself, not only the tag on the page.
2. Save a copy with the date.
3. Check each layer: base model, any adapter, the datasets.
4. Write down who approved the use.

## If there is no license

Then you have no clear permission. Ask the author, who has often just forgotten.

## If you publish

Choose a license, state it at the top of your [model card](/blog/write-a-model-card/), and name the license of your base. Leaving it out doesn't make a model freer. It makes it unusable for careful people.
