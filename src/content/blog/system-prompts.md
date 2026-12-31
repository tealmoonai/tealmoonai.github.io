---
title: How to write a system prompt that holds up
description: What belongs in one, what doesn't, and how to keep it working as it grows. With a template you can adapt.
topic: using-models
published: 2026-12-31
---

A system prompt is the set of instructions a model receives before the user's first message. It sets the job, the rules and the style for the whole conversation.

## A template

```text
You answer questions from customers of a bicycle repair shop.

Use only the information under "Shop details". If the answer
is not there, say so and give the phone number.

Style: two to four sentences. Plain words. No greeting.

Example
Customer: do you fix e-bikes
You: We do. We service motors from Bosch and Shimano, and
can usually look at a bike within two days.

Shop details
...
```

Notice the order: the job, the limits, the style, an example, then the facts.

## What makes it work

**Say what to do, not only what to avoid.** "Answer in plain words" works better than "don't use jargon".

**Give reasons for unusual rules.** "Never quote a price, because prices depend on an inspection" lets the model handle cases you didn't list.

**Cover the awkward cases.** What if the question is off topic? What if information is missing? If you don't say, the model will improvise.

**Show an example.** One or two are worth a page of description.

## What to leave out

- **Flattery and pressure.** "You are the world's greatest expert" adds little. Capital letters and threats mostly make a model overdo that one rule.
- **Secrets.** Assume a determined user can get the model to reveal the text. Keep keys and private information out.
- **Security rules.** "Only show orders that belong to this user" must be enforced by your code. A prompt is guidance, not a lock.

## When it grows

Every failure tempts you to add a line, and after months you have forty rules, some in conflict. Now and then, take it apart. Remove each rule in turn and run your [regression tests](/blog/regression-tests-for-prompts/). If nothing changes, leave it out.

Keep it in version control along with your code, so you can see what changed when behavior does.

## Small models

Smaller models follow long prompts less reliably. Keep it short, put the main rule at the end as well as the start, and lean on examples. If that still isn't enough, it may be [time to fine-tune](/blog/fine-tuning-vs-prompt-engineering/).
