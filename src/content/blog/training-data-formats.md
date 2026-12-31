---
title: Training data formats: JSONL, messages and more
description: How to lay out examples for supervised, preference and plain text training, with samples to copy and errors to avoid.
topic: data
published: 2026-12-31
---

Nearly every fine-tuning tool reads JSONL: a text file with one JSON object per line. Each line is one example. What goes inside depends on the kind of training.

## Conversations

The most useful format, and the one to use unless you have a reason not to:

```json
{"messages": [
  {"role": "system", "content": "You answer questions about invoices."},
  {"role": "user", "content": "When is INV-204 due?"},
  {"role": "assistant", "content": "It is due on 14 March."}
]}
```

It is shown on several lines here for reading. In the file it must be on one.

## Instruction style

Older datasets use `instruction`, `input` and `output`. It works for single questions but can't hold a conversation. Convert it to messages by joining the first two into a user message.

## Preference pairs

For [DPO](/blog/what-is-dpo/) and similar methods:

```json
{"prompt": [{"role": "user", "content": "..."}],
 "chosen": [{"role": "assistant", "content": "..."}],
 "rejected": [{"role": "assistant", "content": "..."}]}
```

## Plain text

For [continued pretraining](/blog/continued-pretraining/):

```json
{"text": "A full document goes here."}
```

## Keep the template out of the file

Don't store markers such as `<|im_start|>` in your data. Keep plain messages, and let the tokenizer apply the [chat template](/blog/chat-templates/) in training. Then you can switch models without rewriting the dataset.

## Common errors

- **A line break inside a line.** Line breaks within text must be written as `\n`. Use a JSON library to write the file, never string joining.
- **Commas between lines or brackets around them.** That is a JSON array, not JSONL.
- **Empty answers.** They teach the model to say nothing.
- **Wrong order of roles.** Two user messages in a row will break some templates.
- **Lost characters.** Save as UTF-8, or accents and symbols turn to garbage.

## Check before training

```python
from datasets import load_dataset

data = load_dataset("json", data_files="train.jsonl", split="train")
print(data)
print(data[0])
```

If that loads and the first example looks right, look at ten more at random. Extra fields such as `source` or `id` are fine and well worth having when you later need to trace a bad example.
