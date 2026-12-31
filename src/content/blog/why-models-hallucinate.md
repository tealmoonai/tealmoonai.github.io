---
title: Why language models make things up
description: Hallucination isn't a glitch, it follows from how models work. What causes it and which measures really reduce it.
topic: using-models
published: 2026-12-31
---

Ask a model for a source and it may give you a paper with a believable title, real-sounding authors, and no existence whatsoever. This is usually called hallucination.

## Why it happens

A model is trained to continue text in a likely way. "Likely" and "true" overlap a great deal, which is why models are useful at all. Where they part, the model follows likely.

It has no separate place to look up whether it knows something. A well-known fact and a plausible invention are produced by the same process, in the same confident tone.

Training can make it worse. If example answers always answer, and never say "I don't know", the model learns that not knowing isn't an option.

## When to be most suspicious

- Quotes, references, links and case numbers
- Exact figures and dates
- Little-known people, places and products
- Recent events
- Questions that contain a false assumption: "why did she resign?" when she didn't

## What helps

**Give it the text.** Answering from a supplied document is far safer than from memory. That is the idea behind [retrieval](/blog/fine-tuning-vs-rag/).

**Give it a way out.** "If the text doesn't say, answer: not stated." Without this, a gap gets filled.

**Ask for the evidence.** Have it quote the sentence it relied on, then check by code that the sentence is really there.

**Train it in.** When fine-tuning, include questions that can't be answered, with replies that say so.

**Keep a person in the loop** where mistakes are costly. See [human in the loop](/blog/human-in-the-loop/).

## What doesn't help much

**"Don't make things up."** The model doesn't know that it is.

**Asking "are you sure?"** It may change a right answer to a wrong one, simply because doubt seemed to be called for.

**Lowering the [temperature](/blog/what-is-temperature/).** This makes output more consistent. A consistent mistake is still a mistake.

## Fine-tuning can raise the risk

Training a model on facts it has never met teaches it, in effect, to state things it has no basis for. That is one more reason to use fine-tuning for behavior and documents for facts.

No model today is free of this. Design as if any single statement could be wrong.
