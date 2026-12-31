---
title: How to write a model card people can use
description: A structure to copy, with advice on the two sections most authors rush: what the model is for, and where it fails.
topic: open-models
published: 2026-12-31
---

A model without a card is a mystery file. Writing one takes an hour, and it will also help you, when you return in six months and wonder which data you used.

## The details block

At the top of `README.md` on Hugging Face, between `---` lines:

```yaml
license: apache-2.0
base_model: Qwen/Qwen3-8B-Base
language: [en]
library_name: peft
pipeline_tag: text-generation
datasets:
  - your-name/your-dataset
```

This is what makes the model show up in searches and link to its base. Take care that `license` is right, including any [terms that carry over](/blog/model-licenses/).

## The sections

**1. One sentence.** What it is and what it is good at. "An adapter that makes Qwen3-8B answer support questions in short, plain English."

**2. How to run it.** Code that works when pasted into an empty file. Test it on a machine that isn't yours. This is what most visitors came for.

**3. Intended use.** Say who it is for, and what it is *not* for. Being specific protects people.

**4. Training.** Base model, datasets, method, main settings. Enough for someone to try the same.

**5. Evaluation.** What you measured, on what, compared with what. If you haven't, write that. "Not formally evaluated" is respectable. A table with no method isn't.

**6. Limits.** See below.

**7. Contact.**

## Writing about limits

General warnings are ignored, because every card has them. Use what you saw while testing:

- "Answers in English even when asked in French."
- "Tends to leave out caveats, a side effect of training for short answers."
- "Has no safety training. Add your own filter before giving it to the public."

If you did some [red teaming](/blog/red-team-a-model/), your notes are this section.

## Common mistakes

- Leaving the template text in place
- Example code that forgets to load the adapter
- Promising more than was tested
- Not noting changes between versions

## Keep it current

When someone reports a problem, add it. A card that grows more honest over time is a good sign, and it is what we hope to do with [our own](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora).
