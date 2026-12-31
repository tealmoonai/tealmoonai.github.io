---
title: What are reasoning models?
description: Models that write out their thinking before they answer. When that helps, when it wastes your time, and how much to trust what they write.
topic: open-models
published: 2026-12-31
---

A reasoning model produces a stretch of working before its answer: trying an approach, checking it, sometimes backing out. Many wrap it in `<think>` tags, and applications often hide it.

## Why it helps

A model does a fixed amount of work for each token. If it must answer at once, all the effort has to fit into the first few tokens. Writing out steps gives it more room, and earlier steps are there to build on.

It is like the difference between doing a sum in your head and on paper.

## How they are trained

Usually with reinforcement learning on problems that have checkable answers. The model tries many times, and attempts that end up correct are reinforced. [GRPO](/blog/what-is-grpo/) is one such method. Smaller reasoning models are often trained on worked examples written by larger ones.

## When to use one

**Good:** math, logic, planning, difficult code, anything with several conditions that must all hold.

**Wasteful:** translation, summaries, looking something up in a text, casual chat. You wait longer and pay for more tokens, and the answer isn't better. Sometimes it is worse, because the model talks itself out of a correct first idea.

Some models let you turn thinking on and off. Qwen3's released chat models have such a switch.

## Practical points

- **Leave room.** Thinking uses up the output limit. If the limit is low, you may get all working and no answer.
- **Remove old thinking** from the history before the next message. Most chat templates do it for you.
- **Don't add "think step by step".** They already do.
- **State the goal and limits** clearly, and let the model find the route.

## Is the thinking true?

Treat it as a useful draft, not a transcript. Research has shown that the written reasoning can leave out what actually influenced the answer. Tidy steps don't prove a correct result, so check the result itself.

## Where we are

Wind F1 8B Crisp isn't a reasoning model. It was trained to answer directly. Reasoning models are on [our roadmap](/models/) as something in development, and we will describe what they can do once there is something to test.
