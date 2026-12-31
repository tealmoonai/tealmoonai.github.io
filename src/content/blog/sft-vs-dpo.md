---
title: SFT vs DPO: what each stage teaches
description: Supervised fine-tuning says "do it like this". Preference tuning says "this one, not that one". When you need one, the other, or both.
topic: preference-tuning
published: 2026-12-31
---

SFT and DPO are often listed as alternatives. They are closer to two steps of the same process.

## SFT: copy good examples

Supervised fine-tuning gives the model a prompt and one good answer, and trains it to produce that answer. It is the right tool for teaching something new: a format, a task, how to hold a conversation.

Its blind spot is that it only shows what to do. Nothing in the data says what to avoid. If the model has a bad habit, SFT can only drown it out with good examples.

## DPO: choose between two

[DPO](/blog/what-is-dpo/) shows two answers and says which is better. The rejected answer is the useful part, since it points directly at the habit you want gone.

Its weakness is the reverse. It shifts the odds between things the model can already do. It won't reliably teach a skill the model lacks.

## Side by side

| | SFT | DPO |
| --- | --- | --- |
| Data | Prompt and answer | Prompt, better answer, worse answer |
| Good for | New skills and formats | Tone, length, judgment |
| Learning rate | Higher | Much lower |
| Main risk | Copying errors in the data | Pushing too far |

## Which do you need?

**SFT only**, for most business tasks. Sorting, extracting, and writing in a set format have clear right answers.

**SFT, then DPO**, when answers are correct but not how you would like them: too long, too cautious, too chatty.

**DPO only**, when you start from a capable instruct model and want to change one habit.

## Try the cheaper fix first

If the SFT model is too wordy, look at the SFT data. If the answers in it are wordy, DPO would be working against your own examples. Fix those, train again, and see what is left.

## A natural source of pairs

Once an SFT model exists, it gives you rejected answers for free. Run it on real prompts, pick out the answers with the problem, and write better ones. Those pairs are aimed exactly at your model's mistakes, which makes them more useful than pairs written about some other model.
