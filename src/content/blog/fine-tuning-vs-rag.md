---
title: Fine-tuning vs RAG: which one do you need?
description: Retrieval gives a model facts at the moment of asking. Fine-tuning changes how it behaves. Most projects can tell which they need in a minute.
topic: fine-tuning
published: 2026-12-31
---

These two get compared as if they were rivals. They solve different problems, and the quickest way to choose is to look at how your current model fails.

## The short version

- If the answer is wrong because the model **didn't know something**, use retrieval.
- If the answer is wrong because of **how the model responds**, consider fine-tuning.

## What RAG does

RAG stands for retrieval-augmented generation. When a question comes in, a search step finds relevant passages in your documents. Those passages go into the prompt, and the model answers using them. The model itself never changes.

That means you can update a document and the next answer reflects it. You can also show the passage an answer came from, which matters whenever someone needs to check.

## What fine-tuning does

Fine-tuning changes the weights by training on examples. The new behavior is always there, with nothing extra in the prompt. It suits consistent format, tone, and tasks that are easier to show than to describe.

## Side by side

| | RAG | Fine-tuning |
| --- | --- | --- |
| Best for | Facts that change | Behavior that should stay the same |
| Update | Edit a document | Train again |
| Sources | Can be shown | Can't be traced |
| Main work | Search quality | Example quality |
| Prompt length | Longer | Shorter |

## Test before you build either

Take twenty real questions your model gets wrong. For each one, paste the correct source passage into the prompt by hand and ask again.

If the answers become right, your problem is knowledge, and retrieval will fix it. If the model has the facts in front of it and still answers in the wrong shape or tone, retrieval won't help, and you have a case for fine-tuning.

## Using both

They combine well. One pattern is to fine-tune a model on examples that include retrieved passages, so it learns to stay within them and to say when they don't contain the answer. Retrieval supplies the facts, and training supplies the discipline.

If you go this way, get retrieval working first. A model trained to rely on passages can't make up for a search step that returns the wrong ones. Our guide to [testing a RAG system](/blog/evaluate-a-rag-system/) shows how to check the two parts separately.
