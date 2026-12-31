---
title: How to make a language model respond faster
description: Find out whether reading or writing is the slow part, then choose a fix. From free changes to speculative decoding.
topic: using-models
published: 2026-12-31
---

A response has two phases, and they are slow for different reasons.

- **Reading the prompt.** Limited by raw computing power. It decides how long you wait for the first word.
- **Writing the answer.** Limited by memory speed. It decides how fast words follow.

Measure both before changing anything.

## If the first word is slow

**Shorten the prompt.** Half the text takes about half the time. Look at the retrieved documents and the chat history first.

**Reuse the start.** With prefix caching, a server keeps its work for text it has already seen. It only works if the beginning is *identical*, so put fixed instructions first and changing parts last. A timestamp at the top of a prompt ruins it.

## If the words are slow

**Fit in graphics memory.** If part of the model runs from ordinary memory, fix that before anything else.

**Use a smaller file.** [4-bit](/blog/4-bit-vs-8-bit/) instead of 8-bit means half as much to read for each token.

**Use a smaller model.** A 4B tuned for your task may match a general 8B at twice the speed.

**Ask for less.** An answer half as long takes half the time. This is the most overlooked fix. See [why models are wordy](/blog/why-models-are-wordy/).

## Speculative decoding

A small, quick model drafts several tokens ahead, and the large model checks them all in one go. Correct guesses are kept, and at the first wrong one the large model takes over.

Done properly, the output has the same quality as the large model alone. The gain depends on how often the draft is right: high for code and predictable text, low for creative writing. It needs memory for the second model.

## If you have many users

Use a server with **continuous batching**, such as vLLM. New requests join the ones already running instead of waiting in line. Each reply may be slightly slower, while total output rises many times over.

## Or make it feel faster

[Streaming](/blog/streaming-responses/) changes nothing about the total time and everything about the wait. If people read the answers, do this first.

## Check quality afterwards

Every fix except caching and speculative decoding changes the output a little. Run your [test set](/blog/build-a-test-set/) again after each.
