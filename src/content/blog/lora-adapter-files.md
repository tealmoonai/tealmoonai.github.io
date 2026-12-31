---
title: What is inside a LoRA adapter folder?
description: A tour of the files you get when you download or save an adapter, using our own Wind F1 release as the example.
topic: lora
published: 2026-12-31
---

Download an adapter and you get a handful of files. Knowing what each does makes problems much easier to track down. We will use [Wind F1 8B Crisp](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora) as the example.

## adapter_config.json

The most useful file, and it is readable text. The parts that matter:

```json
{
  "base_model_name_or_path": "unsloth/Qwen3-8B-Base-unsloth-bnb-4bit",
  "peft_type": "LORA",
  "r": 32,
  "lora_alpha": 64,
  "lora_dropout": 0,
  "target_modules": ["q_proj", "k_proj", "v_proj", "o_proj",
                     "gate_proj", "up_proj", "down_proj"]
}
```

From this you can tell which base to load, how large the adapter is, how strongly it is applied, and which [layers](/blog/lora-target-modules/) it touches. Here the scale is 64 / 32, or 2.

## adapter_model.safetensors

The trained weights: an A and a B matrix for each targeted layer. The [safetensors](/blog/what-is-safetensors/) format holds only numbers, so opening it can't run code. Older adapters may have a `.bin` file, which can, so treat those from unknown sources with care.

## tokenizer.json and tokenizer_config.json

These turn text into tokens. They are often the same as the base model's, but not always: training tools may set a padding token or a new template. Load the tokenizer from the adapter folder to be safe.

## chat_template.jinja

The exact layout for conversations. Wind F1 uses ChatML, where each message sits between `<|im_start|>` and `<|im_end|>`. If you format prompts by hand and get odd answers, compare your text with this file.

## README.md

The model card. The block at the top between `---` lines is read by Hugging Face to show the base model, language and datasets. The rest is for people.

## What isn't there

The base model. The adapter only points to it, and your code downloads it separately. That also means the adapter depends on the base staying available, so keep your own copy if a product relies on it.

You may also see `optimizer.pt` or `trainer_state.json` in training checkpoints. They are for resuming training and can be left out when you publish.
