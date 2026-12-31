---
title: How to run a language model on your own computer
description: What you need, which tool to start with, and how to pick a model that fits. A beginner's guide to local AI.
topic: local-ai
published: 2026-12-31
---

You can run a capable language model on a fairly ordinary computer. Nothing you type leaves the machine, it works without internet, and there is no bill per message.

## What you need

Memory matters more than anything else. The model has to fit in it, ideally in your graphics card's own memory (VRAM), which is much faster.

| Memory available | Comfortable size in 4-bit |
| --- | --- |
| 8 GB | 3B to 4B, or 8B at a squeeze |
| 12 to 16 GB | 8B to 14B |
| 24 GB | up to about 32B |

Macs with Apple silicon share one pool of memory between processor and graphics, so a 16 GB Mac can run an 8B model well. No graphics card? You can still [run on the CPU](/blog/run-an-llm-on-cpu/), just more slowly.

## The easy way

**LM Studio** is a desktop app. You search for a model, click download, and chat.

**Ollama** is a small command line tool:

```bash
ollama run qwen3:8b
```

The first run downloads the model. After that, you type and it answers. It also offers a local address that other programs can use.

## Choosing a file

You will see names like `Q4_K_M` and `Q8_0`. They tell you how far the model has been compressed. **Q4_K_M is a sensible default**: about a quarter of the 16-bit size, with a small loss of quality. More in [what is quantization](/blog/what-is-quantization/).

Choose an *instruct* or *chat* version. Base models only [continue text](/blog/base-model-vs-instruct-model/).

## When it is slow

The model probably doesn't fit in VRAM, and part of it is running from ordinary memory. Try a smaller model, a smaller file, or a shorter [context length](/blog/context-length-and-memory/).

## What to expect

A small local model is good at rewriting, summarizing, drafting, explaining and simple code. It knows less than the largest hosted models and makes more mistakes on hard problems. Give it the text to work with, instead of relying on what it remembers, and it will do much better.

## Next steps

To run a model with an adapter, or to use one from Python, see [how to run Wind F1 8B](/blog/run-wind-f1-8b/). To compare the tools in more depth, see [local LLM tools compared](/blog/local-llm-tools-compared/).
