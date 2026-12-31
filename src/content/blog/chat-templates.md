---
title: Chat templates explained
description: Models don't see a conversation, only one long string. The template decides how it is laid out, and a mismatch quietly ruins answers.
topic: training
published: 2026-12-31
---

In code, a chat is a tidy list of messages. A model only reads tokens in a row. The chat template is the rule for turning one into the other.

## What it looks like

This is ChatML, the format Wind F1 uses:

```text
<|im_start|>system
You are a helpful assistant.<|im_end|>
<|im_start|>user
What is a token?<|im_end|>
<|im_start|>assistant
```

The markers show who is speaking and where each message ends. The string stops right after `assistant`, so the most natural thing for the model to do next is answer.

Other models use different markers. The wording of a marker isn't important. Using the ones the model was trained on is.

## Use the built-in template

Most tokenizers carry their own:

```python
text = tokenizer.apply_chat_template(
    messages, tokenize=False, add_generation_prompt=True
)
```

Use `add_generation_prompt=True` when asking for an answer, because it adds that final `assistant` line. Use `False` for training examples, where the answer is already there.

## What goes wrong

**Wrong template.** Answers are vague, off topic, or include stray markers. Nothing reports an error.

**The model won't stop.** It should end its turn with a marker such as `<|im_end|>`. If the generator doesn't treat that as a stopping point, the model carries on and invents the user's next message. Tell it to stop there:

```python
stop = tokenizer.convert_tokens_to_ids("<|im_end|>")
model.generate(**inputs, eos_token_id=stop)
```

**Doubled start tokens.** The template may add a start token, and the tokenizer adds another. When tokenizing text that has already been through a template, pass `add_special_tokens=False`.

**An unexpected system message.** Some templates insert a default one if you leave it out. If training had it and your application doesn't, the prompts no longer match.

## The one habit to have

Print the final string. Do it once in training and once in the application, and compare them. It takes a minute and catches most template mistakes, which are otherwise some of the hardest to see.
