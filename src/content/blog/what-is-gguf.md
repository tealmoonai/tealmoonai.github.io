---
title: What is a GGUF file?
description: The single-file format behind Ollama, LM Studio and llama.cpp. How to read the file names and make one yourself.
topic: local-ai
published: 2026-12-31
---

GGUF is a file format for running language models on ordinary computers. It comes from the llama.cpp project and is used by most desktop tools.

## What is inside

Everything the model needs, in one file: the weights, usually compressed, along with the tokenizer, the settings, and often the [chat template](/blog/chat-templates/).

A model in the usual Hugging Face layout is a folder with several files. GGUF packs it into one that you can copy to another machine and open.

## Reading the name

```text
Qwen3-8B-Q4_K_M.gguf
```

- **Q4:** about 4 bits per weight
- **K:** the newer "K-quant" method, which gives more bits to the parts that need them
- **M:** medium. There is also S (small) and L (large)

Common choices, for an 8B model:

| Name | Size | Use |
| --- | --- | --- |
| Q8_0 | 8.5 GB | Closest to the original |
| Q6_K | 6.7 GB | Very close |
| Q5_K_M | 5.9 GB | A good middle |
| Q4_K_M | 5 GB | The usual default |
| Q2_K | 3.3 GB | Only if nothing else fits |

## Why it suits home computers

llama.cpp can split a model between the graphics card and ordinary memory. You choose how many layers go on the card. That makes it possible, if slow, to run a model larger than your VRAM.

## Making one

You need a full model, not a bare adapter. If you trained a LoRA, [merge it](/blog/merge-a-lora-adapter/) first. Then, from the llama.cpp folder:

```bash
python convert_hf_to_gguf.py ./merged-model --outfile model-f16.gguf
./llama-quantize model-f16.gguf model-Q4_K_M.gguf Q4_K_M
```

The first command converts, and the second compresses. Keep the f16 file until you are sure which sizes you want, because you can't recover quality from a compressed one.

## When not to use it

For serving many users from a proper GPU, tools such as vLLM with the original format are usually faster. For training, you need the original weights. GGUF is for running.

## Safety

GGUF holds data, not programs, so it is safer than older formats that could run code when opened. Still, download from people you recognize and keep your tools up to date.
