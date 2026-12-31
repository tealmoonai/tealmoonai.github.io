---
title: Publishing your first model on Hugging Face
description: From a folder on your disk to a public page: what to upload, what to leave out, and a check to do before you share the link.
topic: open-models
published: 2026-12-31
---

You have trained a model or adapter and want others to try it. Uploading takes minutes. A little preparation makes it useful.

## 1. Check that you may

Look at the [license](/blog/model-licenses/) of the base model and of your [data](/blog/dataset-licenses/). Also think about what the model might have [memorized](/blog/overfitting/). Something published can be copied within minutes, and taking it down doesn't undo that.

## 2. Tidy the folder

For a LoRA adapter you need:

- `adapter_config.json`
- `adapter_model.safetensors`
- the tokenizer files and chat template
- `README.md`

Leave out `optimizer.pt`, `scheduler.pt`, `rng_state.pth` and checkpoint folders. They are large and only useful for resuming training. Look for anything private too, such as logs or file paths with your name in them.

## 3. Upload, privately at first

```bash
pip install -U huggingface_hub
hf auth login
hf upload your-name/your-model ./my-adapter --private
```

Older versions of the tool use `huggingface-cli` in place of `hf`.

From Python, `model.push_to_hub("your-name/your-model", private=True)` does the same. Do it for the tokenizer as well.

## 4. Write the card

At the very least: what it is, how to run it, what it was trained on, the license and the known limits. [How to write a model card](/blog/write-a-model-card/) has a template.

## 5. Try it as a stranger

This step finds most of the problems. In a fresh environment, on another machine or in a free notebook, copy the code from your own page and run it. Does it load? Does it find the right base? Does it stop when it should?

## 6. Make it public

Change the visibility in the settings. Then tag a version, so people can rely on it staying the same:

```python
from huggingface_hub import HfApi

HfApi().create_tag("your-name/your-model", tag="v1.0")
```

## Afterwards

Turn on notifications for discussions and reply to them. The first questions show you what your page forgot to explain.

If you find a serious flaw, say so at the top of the card, and publish a new version instead of quietly replacing the files. Someone may already depend on them.
