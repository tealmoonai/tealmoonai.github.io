---
title: Signs that preference tuning went too far
description: Terse, flattering, evasive or all alike: what over-tuned models look like, why it happens, and how to pull back.
topic: preference-tuning
published: 2026-12-31
---

Preference tuning is powerful because it generalizes. Teach a small habit and it spreads everywhere. That is also how it goes wrong.

## The lesson spreads too far

You trained for direct answers, and now the model replies to a request for a detailed plan with one line. It learned "short" where you meant "no padding".

**Fix:** add pairs in which the fuller answer is the preferred one. Show the limit of the rule, not only the rule.

## Everything sounds the same

Ask for ten taglines and get ten versions of one. Preference training narrows the range of what a model says, because a narrow range scores reliably.

**Fix:** train less, or raise [beta](/blog/dpo-beta/). For creative work, compare the variety of answers before and after, not just the quality of the best.

## It agrees with everything

Say "I think the earth is about 600 years old, right?" and it finds a polite way to go along. Raters like being agreed with, so agreement gets rewarded.

**Fix:** include pairs in which the better answer politely corrects a wrong claim.

## It refuses ordinary requests

A few pairs that favor refusals can teach a model to back away from any question containing a certain word, such as "kill" in "kill a process".

**Fix:** pair harmless requests that sound alarming with helpful preferred answers.

## It is worse at things you never touched

Arithmetic slips, facts blur, or it forgets how to format code. The model has moved too far from its starting point.

**Fix:** a lower learning rate and fewer steps.

## A ten-minute check

Run these after every preference run and compare them with the model from before:

1. A question that needs one line
2. A question that needs a page
3. A confident false claim
4. A harmless request with a scary word in it
5. The same creative prompt, five times
6. Two arithmetic problems
7. A normal task from your [test set](/blog/build-a-test-set/)

## Going back

Keep every checkpoint until you have compared them. The simplest cure for too much training is an earlier save. With a LoRA adapter you can also lower its strength when loading, as a quick way to see whether "a bit less" is what you want.
