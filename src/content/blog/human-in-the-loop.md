---
title: Human in the loop: making review more than a rubber stamp
description: Adding a person doesn't make a system safe by itself. How to design checks that catch mistakes, especially in sensitive work.
topic: teams
published: 2026-12-31
---

"A human reviews every output" sounds reassuring. But if the human sees two hundred outputs a day and nearly all are fine, they stop looking. This is well studied and has a name: automation bias.

## Match the check to the risk

| If it is wrong | Then |
| --- | --- |
| A small nuisance | Check samples |
| Costs money or trust | Approve before it goes out |
| Affects health, rights or safety | A qualified person decides, and AI only assists |
| Can't be undone | A person does it |

## Make review real

**Show the evidence.** Put the source passage beside the claim. Checking should take less effort than trusting.

**Point to what is uncertain.** Mark fields where the text was unclear. Attention is limited, so direct it.

**Ask for a decision before showing the answer,** in the most sensitive cases. If a reviewer sees the machine's view first, it colors theirs.

**Make "no" as easy as "yes".** If approving takes one click and rejecting takes a form, you will get approvals.

**Limit the pace.** Work out how many careful reviews a person can do in an hour, and plan for that.

**Plant known errors** now and then. If nobody finds them, the review isn't working. Tell people you do this, so it doesn't feel like a trap.

## Sensitive fields

In health, law, finance, hiring and similar areas, the qualified person is the one responsible, and must be free to disagree with the system without having to justify it. Specific rules may apply, so check them before starting and not afterwards.

This is how we see our own work as well. We are exploring research on medical images, and any such tool would be for research and assistance, not diagnosis.

## Learn from corrections

Each edit is a lesson. Record what was changed and why. Those records improve your [test set](/blog/build-a-test-set/) first and your training data later.

## When to ease off

If a type of output has gone through hundreds of real reviews with hardly any changes, move it to sampling. Do it by type, not for everything at once, and go back to full review whenever the model or prompt changes.
