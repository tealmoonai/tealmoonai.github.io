---
title: LoRA adapter has no effect? Check these first
description: The adapter loads without an error, but the answers look just like the base model's. The usual causes, in the order to check them.
topic: lora
published: 2026-12-31
---

This is one of the more frustrating problems in fine-tuning because nothing fails. Work down the list.

## 1. Is it active?

```python
print(model.active_adapters)
print(model.peft_config)
```

You should see your adapter's name. If you called `disable_adapter()` or loaded a second one, the wrong thing may be switched on.

## 2. Did the weights load?

Look at the log for warnings about missing or unexpected keys. If the names inside the file don't match the names in the model, the adapter can be created empty, and an empty adapter adds zero.

```python
for name, weights in model.named_parameters():
    if "lora_B" in name:
        print(name, weights.abs().sum().item())
        break
```

LoRA's B matrices start at zero. If the sum is still zero, you are looking at an untrained or unloaded adapter.

## 3. Is it the right base?

Open `adapter_config.json` and read `base_model_name_or_path`. Base and instruct versions of a model have the same shapes, so mixing them up raises no error and gives strange results.

## 4. Is the prompt formatted the same way?

This is the most common cause. If you trained with a chat template and test with a bare string, the model never sees the pattern it learned to respond to.

```python
text = tokenizer.apply_chat_template(
    messages, tokenize=False, add_generation_prompt=True
)
print(text)
```

Print it and compare it with one training example, character by character. Load the tokenizer from the adapter's folder, not the base.

## 5. Did it learn anything?

Try prompts taken straight from the training data. If those come out right, the adapter works and the issue is that it doesn't generalize: you need more varied examples. If not, look at the [loss curve](/blog/how-to-read-loss-curves/). A flat line suggests the learning rate was too low or the labels were masked incorrectly.

## 6. Did the server drop it?

If it works in Python and not in your serving tool, check that the tool was started with adapters enabled and that your request names the adapter. Many servers quietly answer with the base model when it is asked for by name.
