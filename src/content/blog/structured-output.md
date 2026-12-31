---
title: Getting reliable JSON from a language model
description: Four levels of control, from asking nicely to making invalid output impossible, and the checks you need at every level.
topic: using-models
published: 2026-12-31
---

If a program reads the model's answer, "mostly valid JSON" isn't good enough. Here are the options, from weakest to strongest.

## 1. Ask, with an example

```text
Return only JSON in this form:
{"name": "Ada Park", "date": "2026-03-14", "total": 42.5}
Use null for anything not in the text.
```

Showing the shape works better than describing it. Good for experiments. Expect the occasional "Here is your JSON:" in front.

## 2. JSON mode

Many tools have a setting that guarantees valid JSON. It doesn't guarantee *your* JSON: fields can be missing or misnamed.

## 3. Constrained output

This is the dependable choice. You supply a schema, and at each step the tool blocks every token that would break it. Output that doesn't fit can't be produced.

```python
from pydantic import BaseModel

class Invoice(BaseModel):
    name: str
    date: str | None
    total: float | None

schema = Invoice.model_json_schema()
```

llama.cpp, Ollama, vLLM and many hosted services accept a schema like this in one form or another.

## 4. Fine-tuning

If you handle large volumes with a small model, training on correct examples improves what goes *into* the fields. Combine it with constrained output, which takes care of the shape.

## Correct shape, wrong content

A schema can force `total` to be a number. It can't make it the right number. So:

- **Allow null.** If a field must be filled, the model will invent something to fill it.
- **Check against the source.** Does that total appear in the text?
- **Check the logic.** Is the end date after the start date?

## Order the fields with care

Models write from left to right. If you want a short explanation and a label, put the explanation first, so that the label can build on it. The other way round, you get a guess followed by an excuse.

## Plan for failure

Even with a schema, output can be cut short by a length limit. Parse it in a `try` block, retry once, then put the item aside for a person. Log every failure with its input. Those are your next [test cases](/blog/build-a-test-set/).
