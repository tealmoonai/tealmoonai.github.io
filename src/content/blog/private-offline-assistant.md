---
title: Setting up a private, offline AI assistant
description: How to build an assistant that never sends your words anywhere, and how to check that it really doesn't.
topic: local-ai
published: 2026-12-31
---

Some things you would rather not paste into a website: a contract, medical letters, notes about a colleague. A local model can help with them without anything leaving your computer.

## The setup

1. Install a tool such as LM Studio or Ollama. [Our comparison](/blog/local-llm-tools-compared/) helps you choose.
2. Download an instruct model that fits your [memory](/blog/how-much-vram/). A 4B or 8B model in 4-bit is a good start.
3. Disconnect from the internet.
4. Ask it something.

If it answers with the network off, the model is running on your machine.

## Working with documents

For a document of a few pages, paste the text into the chat. That is more reliable than any clever system, and you can see exactly what the model was given.

For a large collection you need search: a tool that finds the relevant passages and adds them to the prompt. Several desktop apps include this. Check that the part that indexes your files, the embedding model, runs locally too. That step is easy to overlook, and some tools send it to an online service by default.

## Where data can still get out

Local isn't automatically private. Look at:

- **Usage reporting.** Turn it off in the settings.
- **Web search or plugins.** They send your query out, by design.
- **Cloud models in the same menu.** Some apps offer both. Know which one is selected.
- **Synced folders.** Chat history saved in a folder that syncs to the cloud is in the cloud.
- **An open address.** Tools that act as a server should listen on `127.0.0.1` only, unless you mean to share it with your network.

## Protect what stays

Chats are often saved as plain files. Turn on disk encryption, set a screen lock, and delete conversations you don't need.

## What it is good for

Summaries, first drafts, rewording, pulling dates and names from a letter, explaining a confusing paragraph. Keep the original beside you and check anything that matters, since small models [make things up](/blog/why-models-hallucinate/) like any other.

For legal, medical or financial matters, use it to prepare your questions, and take those to a person who is qualified to answer.
