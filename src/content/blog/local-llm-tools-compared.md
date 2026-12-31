---
title: Ollama, LM Studio, llama.cpp, vLLM: which to use?
description: Five ways to run an open model, what each one is best at, and a simple rule for choosing.
topic: local-ai
published: 2026-12-31
---

They all take a model and give you answers. They differ in who they are built for.

## LM Studio

A desktop app with a chat window, model search and settings you can click. No command line needed. The best place to start if you just want to try things. The app is free to use, but not fully open source.

## Ollama

A command line tool that runs in the background and gives other programs an address to talk to. One command downloads and starts a model. A good fit for developers who want a local model behind their own scripts.

Watch the default context length, which can be shorter than the model allows. If it seems to forget the start of a long document, that is probably why.

## llama.cpp

The engine underneath much of the above. You get control over everything: how many layers go on the graphics card, cache settings, new model types early. It runs on almost anything, including machines with no graphics card. You will be reading documentation.

## Transformers

The Python library from Hugging Face. It isn't the fastest, but it supports the most models, and it lets you load adapters, look inside and fine-tune. Use it for experiments and development.

## vLLM

A server for GPUs with many users. It handles requests together, so total output is far higher than answering one at a time. It also serves [several adapters](/blog/serve-multiple-lora-adapters/) at once. It is meant for Linux and expects the model to fit in graphics memory.

## At a glance

| Tool | Best for | Format |
| --- | --- | --- |
| LM Studio | Trying models | GGUF, MLX |
| Ollama | Local apps | GGUF |
| llama.cpp | Control, odd hardware | GGUF |
| Transformers | Experiments, training | Safetensors |
| vLLM | Many users | Safetensors |

## The short rule

Just you, no code: **LM Studio**. Just you, with code: **Ollama**. Training or testing: **Transformers**. Other people depending on it: **vLLM**.

Moving between them is easier than it looks. Most offer an address compatible with OpenAI's API, so your application code can stay nearly the same. The thing to check each time is that the [chat template](/blog/chat-templates/) is applied correctly.
