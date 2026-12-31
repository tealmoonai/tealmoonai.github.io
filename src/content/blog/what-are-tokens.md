---
title: What are tokens? How models read text
description: Models read pieces, not words or letters. Why that affects cost, spelling, arithmetic and languages other than English.
topic: using-models
published: 2026-12-31
---

A language model never sees letters or words. Text is first cut into pieces called tokens, and each piece is swapped for a number.

## What a token looks like

Common words are usually one token. Rarer ones are split:

```text
"The moon"        ->  The | moon
"unbelievable"    ->  un | believ | able
```

The exact cuts depend on the model. Spaces often belong to the word that follows.

A rough guide for English: **1 token is about 4 characters, or three quarters of a word.** So 1,000 words come to around 1,300 tokens.

## Why not words?

A list of all words could never be complete, with names, typos and new terms arriving daily. Single letters would work, but make every text very long. Pieces are the compromise: anything can be written, and common things stay short.

## What this explains

**Cost and limits.** Prices and [context windows](/blog/what-is-a-context-window/) are counted in tokens.

**Trouble with letters.** Asked how many r's are in "strawberry", a model sees two or three pieces, not ten letters. It has to remember the spelling instead of looking at it.

**Shaky arithmetic.** Long numbers may be cut in awkward places, so digits don't line up.

**Unequal languages.** Tokenizers are built from the text they were trained on, much of it English. The same sentence in Hindi, Tamil or Amharic can take several times more tokens. That makes it slower, dearer and quicker to fill the window. It is one of the things to check when choosing [models for local languages](/blog/models-for-local-languages/).

## Count them yourself

```python
from transformers import AutoTokenizer

tokenizer = AutoTokenizer.from_pretrained("Qwen/Qwen3-8B")
ids = tokenizer.encode("How long is this sentence?")
print(len(ids), tokenizer.convert_ids_to_tokens(ids))
```

Use the tokenizer that belongs to your model, because counts vary between them.

## Special tokens

Some tokens aren't text. They mark the start of a message or the end of an answer, such as `<|im_end|>`. They make conversations possible, and we cover them in [chat templates](/blog/chat-templates/).
