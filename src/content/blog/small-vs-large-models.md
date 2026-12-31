---
title: Small vs large language models: how to choose
description: What you give up with a small model, what you gain, and which kinds of work don't need a big one.
topic: open-models
published: 2026-12-31
---

"Small" here means about 1 to 14 billion parameters: a model that runs on a laptop or one graphics card. Large ones need servers.

## What size buys

**Knowledge.** More room for facts. Small models know the famous things and guess at the rest.

**Harder problems.** Long chains of reasoning, subtle instructions, large codebases.

**Forgiveness.** Large models cope with vague prompts. Small ones need clear ones.

**More languages,** and at a better level.

## What small gives back

- **Privacy.** It can run where your data already is.
- **Speed.** Short waits, even without special hardware.
- **Cost.** Cheap to run constantly, on every document or keystroke.
- **Control.** You can fine-tune it on one card and keep that version for as long as you like.
- **Offline use.**

## Which jobs need which

| Small is usually fine | Large is usually better |
| --- | --- |
| Sorting and tagging | Open research questions |
| Pulling fields from text | Complex code changes |
| Rewriting and summarizing a page | Long documents with subtle links |
| Answering from supplied text | Answering from memory |
| One fixed task, repeated | Whatever comes along |

The pattern: if the **information is in the prompt** and the **task is narrow**, small works.

## Closing the gap

A small model tuned for one job can match a much larger general model on that job, and only that one. This is where [fine-tuning](/blog/what-is-fine-tuning/) pays off best.

[Retrieval](/blog/fine-tuning-vs-rag/) makes up for missing knowledge. Splitting a task into steps makes up for weaker reasoning.

## Use both

Let a small model take the routine cases and pass hard ones to a larger one. The difficulty is knowing which are hard. Simple rules work better than asking the small model whether it feels sure: length, topic, or a failed check on the output.

## How to decide

Start with the largest model you can easily get, to learn whether the task is possible at all. Then go down in size until your [test set](/blog/build-a-test-set/) shows a drop you mind. Go back up one step, and stop there.

We favor smaller models, since more people can run them. That is a preference, though, and your test results should count for more.
