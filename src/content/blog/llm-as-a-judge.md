---
title: Using one model to judge another
description: Model judges are fast, cheap and biased in known ways. How to set one up and how to check that you can trust it.
topic: evaluation
published: 2026-12-31
---

Some answers can't be checked by code. Reading five hundred of them by hand after every change isn't realistic either. So people ask a strong model to do the grading.

## Write a specific question

"Rate this answer from 1 to 10" gives you a lot of 7s and 8s. Ask something that can be answered:

```text
Question: {question}
Facts that must appear: {facts}
Answer to check: {answer}

For each fact, say whether the answer states it: yes or no.
Then say whether the answer claims anything that
contradicts the facts: yes or no, with a quote.
```

Yes or no questions are more consistent than scores, and tell you what went wrong.

If you need an overall preference, show two answers and ask which is better. Comparing is easier than scoring, for models as for people.

## Known biases

- **Position.** Judges often favor the answer shown first. Run each pair both ways, and count it only if the verdict holds.
- **Length.** Longer looks better. Tell the judge that length doesn't count, and check whether it listened.
- **Family.** Models tend to like writing that resembles their own. Avoid using a model to judge itself or its relatives.
- **Confidence.** A certain tone earns points, even when wrong.

## Check the judge first

1. Take 50 answers and grade them yourself.
2. Have the judge grade the same ones.
3. Compare.

If it agrees with you in 45 of 50, it is useful. If it agrees in 30, improve the instructions, look at the disagreements, and try again. Repeat the check whenever you change the judge model or its prompt.

## Good practice

- Set [temperature](/blog/what-is-temperature/) to 0.
- Ask for the reasoning *before* the verdict.
- Fix the judge's version. If a hosted model is updated underneath you, scores will shift for no reason of yours.
- Read a sample of its verdicts every time.

## Where not to use it

Don't let a model have the last word on facts it can't verify, on expert matters such as medicine or law, or on safety. Use it to sort through the pile, and let [people](/blog/human-evaluation/) decide the cases that count.
