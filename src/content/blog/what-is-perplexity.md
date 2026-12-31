---
title: What is perplexity in language models?
description: A measure of how surprised a model is by a text. What the number means, how to calculate it, and when not to use it.
topic: evaluation
published: 2026-12-31
---

Give a model some text and look at how much probability it gave to each token that actually came next. If it usually expected the right one, perplexity is low. If it was often surprised, perplexity is high.

(This is about the measure. The search company of the same name is another matter.)

## What the number means

A perplexity of 10 means the model was, on average, as unsure as if it were choosing between 10 equally likely options at each step. A perplexity of 1 would mean it knew every token in advance.

It is the training loss in another form:

```text
perplexity = e ^ loss
```

A loss of 2.0 is a perplexity of about 7.4.

## Calculating it

```python
import math
import torch

inputs = tokenizer(text, return_tensors="pt").to(model.device)
with torch.no_grad():
    loss = model(**inputs, labels=inputs["input_ids"]).loss
print(math.exp(loss.item()))
```

For long texts, split into chunks and combine the losses, weighted by the number of tokens, before taking the exponent.

## Good uses

- **Checking [continued pretraining](/blog/continued-pretraining/).** Does the model find documents from your field less surprising than before?
- **Measuring damage from [quantization](/blog/what-is-quantization/).** Compare the full and compressed versions on the same text.
- **Finding odd data.** Examples with extreme perplexity are often broken, in the wrong language, or full of code you didn't know was there.

## Bad uses

- **Comparing different model families.** Perplexity is counted per token, and models cut text differently. A model with larger tokens has fewer, harder guesses. The numbers aren't on the same scale.
- **Judging a chat model.** It says nothing about being helpful, correct or polite. [Preference tuning](/blog/what-is-dpo/) often makes perplexity on ordinary text *worse* while people like the answers more.
- **Detecting AI writing.** Low perplexity can also mean plain, ordinary prose. Tools based on this wrongly accuse real people, and writers working in a second language in particular.

## Watch for leaks

If the text was in the training data, perplexity will be low because the model remembers it. Use text written after the model was trained, or text you know was never public.
