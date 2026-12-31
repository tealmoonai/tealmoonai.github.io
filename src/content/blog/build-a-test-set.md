---
title: How to build a test set for your AI project
description: Fifty good questions will guide a project better than any leaderboard. Where to find them, how to score them, how to keep them honest.
topic: evaluation
published: 2026-12-31
---

A test set is a list of inputs with a way to judge the outputs. If you build one thing before touching a model, build this.

## Start with fifty

Fifty is enough to see large differences, and small enough to read every answer. Grow it to 200 or more as you begin chasing smaller gains.

## Where the questions come from

1. **Real use.** Logs, emails, tickets, with [personal details removed](/blog/remove-personal-data/). Best by far.
2. **People who do the job.** Ask, "What did you get last week that was tricky?"
3. **Your own invention.** For cases that haven't happened yet but could.

Avoid asking a model to write the whole set. You will get tidy questions that a model finds easy.

## A mix that works

- **Half ordinary.** What comes in every day.
- **A quarter hard.** Several questions in one, missing details, odd phrasing.
- **A quarter where the right response isn't an answer:** off topic, impossible, or needing a question back.

People often leave out that last group, and it is where models embarrass you.

## Decide how to score

| Kind | How |
| --- | --- |
| Label, number, date | Exact match by code |
| Contains certain facts | A checklist for each question |
| Must not say something | Search, then read |
| Open writing | [Side by side](/blog/blind-model-comparison/), by people |

For open questions, a checklist is easier than a model answer: "mentions the 30-day limit; says how to return it; doesn't promise a refund". There are many good wordings and only one list.

## Store it simply

```json
{"id": "ret-014", "type": "hard",
 "input": "got the wrong size AND its late, what now",
 "must": ["exchange steps", "apology for delay"],
 "must_not": ["refund promise"]}
```

IDs let you talk about cases, and types let you see where a model is weak.

## Keep it honest

- Never train on it, or on close copies. See [splitting data](/blog/train-test-split/).
- If you have read the failures twenty times and adjusted your prompt for each one, the set is worn out. Add fresh questions.
- When something fails in real use, add it the same day.
