---
title: What is a context window?
description: It is everything a model can see at once. What counts toward it, what happens when it is full, and why more isn't always better.
topic: using-models
published: 2026-12-31
---

The context window is the amount of text a model can take into account at one time, measured in [tokens](/blog/what-are-tokens/). Anything outside it doesn't exist for the model.

## What fills it

All of these share the space:

- the system prompt
- every earlier message in the chat, yours and the model's
- documents you paste or that a search adds
- the answer being written

Room for the answer is easily forgotten. If a window holds 8,000 tokens and your prompt uses 7,900, the reply gets cut off after 100.

## Models don't remember

It feels as if a chat model remembers what you said. In fact the application sends the whole conversation again with every message. When it becomes too long, something has to go, and usually the oldest messages are dropped without telling you. That is when a model "forgets" your instructions.

## Bigger isn't simply better

**Attention thins out.** Models tend to use the beginning and end of a long prompt better than the middle. A fact on page 30 of 60 may be missed.

**Noise hurts.** Ten relevant paragraphs give better answers than a hundred pages containing them.

**It costs.** More tokens mean slower replies, higher bills, or [more memory](/blog/context-length-and-memory/) on your own machine.

Also, the advertised limit is what a model accepts, not what it handles well. Test with your own long documents.

## Using it well

1. **Send less.** Pick the relevant sections.
2. **Put the question last,** after the documents. For long inputs, repeating the main instruction at the end helps.
3. **Label the parts.** Clear headings or tags show where a document starts and stops.
4. **Summarize old turns** instead of carrying them along whole.
5. **Start again.** For a new topic, a new chat is better.

## A quick test

Place an odd fact in the middle of a long document, such as "the office plant is called Gerald", and ask about it. Try different positions and lengths. You will find out where your model starts to miss things. Real questions are harder than this one, so treat the result as a best case.
