---
title: Continued pretraining, and when it helps
description: Before teaching a model to answer questions about a field, you can let it read the field. What that takes and who should bother.
topic: fine-tuning
published: 2026-12-31
---

Most fine-tuning uses question-and-answer examples. Continued pretraining uses plain text. You take a trained model and let it keep reading, this time in your domain: manuals, papers, a codebase, or text in a language it knows poorly.

## How it differs

In supervised fine-tuning, the model learns how to respond. In continued pretraining, it learns what text in a field looks like: the terms, the abbreviations, which ideas appear together. The training goal is the same as in the original pretraining, predicting the next token.

There is no question, no answer, and no chat format. Documents are split into chunks and fed in.

## When it is worth it

- **A language the model handles badly.** More exposure is the main cure.
- **A field with its own vocabulary**, where general models misread common terms.
- **An unusual programming language** or a large private framework.

In each case you need a lot of text. Millions of tokens is a small amount for this method, and a few hundred pages will not do much.

## When it isn't

If you want the model to answer questions about fifty documents, use [retrieval](/blog/fine-tuning-vs-rag/). Reading a document during training does not give a model dependable recall of it.

It is also the wrong tool for tone or format. Examples do that better with far less data.

## Things to watch

- **It weakens chat behavior.** If you start from an instruct model, reading long plain text can wear away its habit of answering. A common order is to start from a base model, continue pretraining, then fine-tune on conversations.
- **It can cause forgetting.** Mix in some general text so the model doesn't drift too far. More on that in [catastrophic forgetting](/blog/catastrophic-forgetting/).
- **Junk gets learned.** Page headers, navigation menus and broken scans will all be absorbed. Cleaning matters even more than usual.

## How to tell if it worked

Compare [perplexity](/blog/what-is-perplexity/) on held-out documents from the same field, before and after. It should fall. Then check a general test too, to see what you paid for that gain.
