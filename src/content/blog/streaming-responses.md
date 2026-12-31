---
title: Streaming AI responses, and when not to
description: Showing words as they are written makes a slow model feel quick. How it works, how to build it, and the details that trip people up.
topic: using-models
published: 2026-12-31
---

Models write one token at a time. Without streaming, you wait for the last one before seeing any. With it, words appear as they are made.

The total time is the same. The *wait* is much shorter, and that is what people notice.

## Two numbers to measure

- **Time to first token:** how long until something appears. It depends mostly on the length of the prompt.
- **Tokens per second:** how fast it continues. Beyond comfortable reading speed, about 5 to 8 a second, faster hardly matters to someone reading along.

If your app feels slow, find out which of these is to blame. A long prompt and a slow model need [different fixes](/blog/make-a-model-faster/).

## A minimal version

Most local tools accept this form:

```python
from openai import OpenAI

client = OpenAI(base_url="http://localhost:11434/v1", api_key="local")
stream = client.chat.completions.create(
    model="qwen3:8b",
    messages=[{"role": "user", "content": "Why is the sea salty?"}],
    stream=True,
)
for chunk in stream:
    if chunk.choices:
        print(chunk.choices[0].delta.content or "", end="", flush=True)
```

## Details that trip people up

**Half-finished formatting.** Markdown arrives in pieces, so `**bold` shows its asterisks until the end appears. Use a renderer that copes with incomplete text.

**Buffering.** If text arrives in one lump on your server but not on your laptop, a proxy is probably collecting it. Turn off response buffering for that route.

**Stopping.** Give people a stop button, and make sure it stops the model as well as the display. Otherwise it goes on working for nobody.

**Scrolling.** Follow new text only if the reader is already at the bottom. Pulling someone back down while they read is maddening.

**Screen readers.** Announce the finished answer, not every fragment.

## When not to stream

- **When a program reads the output.** Wait for the whole [JSON](/blog/structured-output/).
- **When you check the answer first.** If a filter might reject it, the reader shouldn't have seen it already.
- **When answers are very short.** One word doesn't need an entrance.
