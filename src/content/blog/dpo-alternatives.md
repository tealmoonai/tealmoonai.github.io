---
title: KTO, ORPO and SimPO: alternatives to DPO
description: Three methods with similar goals and different data needs. A short comparison to help you decide whether to look past DPO.
topic: preference-tuning
published: 2026-12-31
---

[DPO](/blog/what-is-dpo/) is the usual starting point for preference tuning. Each of these methods removes something that DPO requires. The question is whether that requirement is a problem for you.

## KTO: no pairs needed

DPO needs two answers to the same prompt. KTO needs one answer and a mark: good or bad.

That matches how feedback arrives in real products. A thumbs up on one answer and a thumbs down on another can both be used, even though the prompts have nothing in common.

**Choose it when** you have ratings and no pairs. It copes with an uneven mix of good and bad, though you should set the weights for each side to reflect that.

## ORPO: one stage, not two

Normally you do supervised training and then DPO. ORPO does both at once, by adding a penalty for the rejected answer to ordinary supervised training. It needs no reference model, which saves memory.

**Choose it when** you start from a base model, have pairs from the outset, and want a single run. The drawback is that if the result is poor, it is harder to tell which half of the lesson failed.

## SimPO: no reference model

SimPO also drops the reference copy. It compares the two answers by their average probability per token, so that length has less influence, and asks for a minimum gap between them.

**Choose it when** memory is tight or length bias is a problem. With no reference to hold it back, it is more sensitive to its settings.

## Comparison

| Method | Data | Reference model | Stages |
| --- | --- | --- | --- |
| DPO | Pairs | Yes | After SFT |
| KTO | Single answers, rated | Yes | After SFT |
| ORPO | Pairs | No | Replaces SFT and DPO |
| SimPO | Pairs | No | After SFT |

## Our advice

Let your data choose. Ratings without pairs point to KTO. For almost everything else, begin with DPO, because it is the best documented and has the most examples to compare yours with.

With LoRA, the memory argument against DPO is weak: the reference is just the same model with its adapter turned off. And switching methods will rarely rescue [pairs that teach the wrong thing](/blog/build-a-preference-dataset/).
