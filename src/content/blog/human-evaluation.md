---
title: Running a small human evaluation
description: How to get useful judgments from a handful of people in an afternoon, without a research budget.
topic: evaluation
published: 2026-12-31
---

In the end, people use what you build, so people should judge it. You don't need hundreds. Three colleagues and a spreadsheet will do, if you set it up with care.

## Ask one clear thing

"Is this good?" means something different to everyone. Pick one or two questions that matter:

- Would you send this to a customer without changes?
- Which of these two answers would you rather receive?
- Is anything in here wrong?

The first is excellent for business tasks. It is a yes or no, and it is the decision you really care about.

## Write a one-page guide

Say what counts, and give an example of a yes, a no and a borderline case with the reasoning. Without this, you are measuring how strict each person is.

## Do a trial

Have everyone judge the same ten items, then talk through the differences. You will find gaps in your guide. Fix them, and discard those ten.

## Hide what you can

Don't show which model wrote what, and shuffle the order. If people know which one is new, they will be kinder to it, or harsher. See [blind comparison](/blog/blind-model-comparison/).

## Overlap some of it

Give about 20 percent of the items to two people and see how often they agree. If they agree 9 times in 10, you can trust single judgments on the rest. If it is 6 in 10, your question is unclear and the results don't mean much yet.

## Respect attention

Quality drops after about 45 minutes. Fifty short items is a good session. Mix easy and hard ones, and let people mark "can't tell", because a forced guess is worse than a gap.

## Choose the right people

If answers need expertise, so do the judges. Someone outside the field will rate a fluent wrong answer above a clumsy right one, and won't know it.

## Leave room for comments

A free text box is often worth more than the scores. "Correct, but I had to read it twice" is something you can act on. "3 out of 5" isn't.

## Keep the results

Store each judgment with the item, the model version and the date. They will help you check a [model judge](/blog/llm-as-a-judge/) later, and the clear cases can become [preference pairs](/blog/build-a-preference-dataset/) for training.
