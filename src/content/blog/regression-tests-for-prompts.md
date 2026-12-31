---
title: Regression tests for prompts and models
description: You fix one answer and quietly break three others. A small automatic check stops that, and it can be running today.
topic: evaluation
published: 2026-12-31
---

Changing a prompt feels harmless, since it is only words. But one new sentence affects every answer, not just the one you were fixing. The same goes for switching models or updating the tool that runs them.

## What to test

A regression test asks "does what worked still work?" Collect cases that must not break:

- the ten most common requests
- every failure you have fixed so far
- the rules that matter most, such as never promising a refund

Thirty cases is a good beginning. Keep it quick enough that people don't mind running it.

## Check properties, not exact words

Models rarely write the same sentence twice, so comparing whole answers fails for no good reason. Check what must be true:

```python
import pytest

CASES = [
    ("When do you open on Sunday?", ["10"], ["closed"]),
    ("I want my money back", ["returns page"], ["we will refund"]),
]

@pytest.mark.parametrize("question, must, must_not", CASES)
def test_answers(question, must, must_not):
    answer = ask(question).lower()
    assert all(text in answer for text in must)
    assert not any(text in answer for text in must_not)
```

Also useful: is it under 100 words, is it valid JSON, is it in the right language?

## Deal with chance

Set [temperature](/blog/what-is-temperature/) to 0 for these tests if your product does the same. If it runs higher, run each case five times and require four passes. A case that passes three times in five isn't "flaky". It is telling you that two customers in five get a bad answer.

## Run it automatically

Run it whenever the prompt, the model or its settings change. Keep prompts in version control so they go through the same review as code.

If you use a hosted model, run it weekly as well. The model can change with no action from you.

## Every bug becomes a case

When something goes wrong in real use, add the case *first*, watch it fail, then fix it. After a few months you will have a list of everything that has gone wrong, and the knowledge that it won't do so again unnoticed.

This isn't a replacement for [a full evaluation](/blog/evaluate-a-fine-tuned-model/). It tells you nothing broke. It doesn't tell you anything is good.
