---
title: How to run Wind F1 8B Crisp
description: Load our first model in Python, ask it something, and get clean output. With notes on memory, stopping and common problems.
topic: local-ai
published: 2026-12-31
---

Wind F1 8B Crisp is our first released model. It is a [LoRA adapter](/blog/what-is-lora/), so you load Qwen3-8B Base and add Wind F1 on top.

## What you need

- Python and an NVIDIA graphics card. The base is a 4-bit model of roughly 5 to 6 GB, so 8 GB of VRAM is tight and 12 GB is comfortable.
- These packages:

```bash
pip install torch transformers peft accelerate bitsandbytes
```

## Load it

```python
from peft import PeftModel
from transformers import AutoModelForCausalLM, AutoTokenizer

base = "unsloth/Qwen3-8B-Base-unsloth-bnb-4bit"
wind = "tealmoon/wind-f1-8b-crisp-lora"

tokenizer = AutoTokenizer.from_pretrained(wind)
model = AutoModelForCausalLM.from_pretrained(base, device_map="auto")
model = PeftModel.from_pretrained(model, wind)
model.eval()
```

The first run downloads several gigabytes. Take the tokenizer from the Wind F1 repository, because it carries the right [chat template](/blog/chat-templates/).

## Ask something

```python
chat = [{"role": "user", "content": "3 tips for clean APIs"}]
inputs = tokenizer.apply_chat_template(
    chat, add_generation_prompt=True,
    return_dict=True, return_tensors="pt",
).to(model.device)

output = model.generate(
    **inputs, max_new_tokens=200,
    do_sample=True, temperature=0.7, top_p=0.9,
    eos_token_id=tokenizer.convert_tokens_to_ids("<|im_end|>"),
)
answer = output[0][inputs["input_ids"].shape[1]:]
print(tokenizer.decode(answer, skip_special_tokens=True))
```

The `eos_token_id` line tells the model to stop at the end of its turn. Slicing the output removes your question from the printed text.

## If something looks wrong

- **It keeps talking after the answer.** Check the `eos_token_id` line.
- **Answers are vague or odd.** Make sure you used the chat template and the Wind F1 tokenizer. More checks in [adapter has no effect](/blog/lora-adapter-not-working/).
- **Out of memory.** Close other programs using the card, and shorten the prompt.

## Know its limits

It is an English model trained from a base checkpoint. It doesn't have built-in safety refusals or a separate thinking mode, and its answers can be wrong. Don't rely on it alone for medical, legal or financial decisions. Read the [model page](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora) and review the terms of the base model and datasets before you distribute anything built on it.

Tried it? [Tell us](mailto:contact@tealmoonai.com) what worked and what didn't. That feedback shapes the next Wind model.
