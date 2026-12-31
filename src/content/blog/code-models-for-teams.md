---
title: Should you fine-tune a model on your codebase?
description: Usually not at first. What gives better results sooner, and the cases where training on your own code does pay off.
topic: teams
published: 2026-12-31
---

The idea is appealing: a model that knows your code. For most teams, there are easier ways to get there.

## Why training is a poor fit

Code changes every day. A model trained in March suggests functions that were removed in April. And training on your files doesn't give a model exact recall of them. It learns the *style* and will happily invent a function that looks as though it belongs.

## What to do first

**Give it context.** Good coding tools look up relevant files and add them to the prompt. This is always up to date. Check how well yours does it before considering anything else.

**Write down your conventions.** A short file in the repository: how to run the tests, which libraries to use, what to avoid, one example of a good module. New colleagues need it too.

**Improve the feedback.** Types, linters and fast tests let a tool, or a person, notice mistakes at once.

These three solve most complaints that "it doesn't know our code".

## When fine-tuning does make sense

- **An unusual language.** An in-house language, or an old or rare one that general models handle poorly.
- **A large private framework** that is stable and used everywhere.
- **Fill-in-the-middle completion** with a small, fast local model that should match your style.
- **One repeated job,** such as moving hundreds of files from one pattern to another, where you have many before-and-after pairs.

## Which data

Don't feed in the whole repository. Leave out generated files, copied libraries, dead code and anything containing [secrets](/blog/remove-personal-data/). Reviewed changes are better than raw files: the description is the question, and the change is the answer.

Remember that the model will learn your bad habits as faithfully as your good ones.

## Privacy

If code can't leave your network, a local model is an option without any training. See [self-hosting vs API](/blog/self-hosting-vs-api/).

## Measure it

Pick thirty past changes with tests. Give the model the code from before and the description, and see how often the tests pass. Do it with better context, and again with a tuned model. In our view context should win the first round for most teams, but let your numbers decide.
