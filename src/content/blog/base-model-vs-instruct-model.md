---
title: Base models vs instruct models
description: A base model continues text. An instruct model answers you. Which one to start from depends on how much behavior you want to set yourself.
topic: fine-tuning
published: 2026-12-31
---

Many open models are published twice: once as "Base" and once as "Instruct" or "Chat". The files look alike, but they behave very differently.

## Base: a text continuer

A base model has only been through pretraining. It predicts what comes next in a document. Ask it "What is the capital of France?" and it may answer, or it may write three more quiz questions, because that is also a likely way for such a page to go on.

It has no fixed idea of a user, an assistant, or when to stop talking.

## Instruct: a trained assistant

An instruct model has had further training on conversations, and usually on human or automated preferences. It answers questions, follows a [chat template](/blog/chat-templates/), ends its turn, and often declines harmful requests.

It also arrives with a personality: a typical length, tone and set of habits chosen by whoever trained it.

## Which to fine-tune

Start from **instruct** when:

- you have a small dataset, from dozens to a few thousand examples
- you want a general assistant with adjusted behavior
- you want to keep the safety training that comes with it

Start from **base** when:

- you want to set the behavior yourself, without another team's habits underneath
- you have enough examples to teach conversation from the ground up
- your task isn't chat at all, such as completing code or documents

For most first projects, instruct is the easier choice.

## What we did

Wind F1 8B Crisp starts from Qwen3-8B **Base**. We wanted direct answers, and starting from the base meant we weren't training against an existing chat style. The cost is that the model had to learn everything about conversation from our data. It also doesn't come with built-in safety refusals, which the [model page](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora) says plainly.

That last point applies to anyone starting from a base model. If people outside your team will use it, plan for safety in your data, in the system around the model, or both.
