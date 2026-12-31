---
title: Turning support tickets into training data
description: Your ticket history looks like a ready-made dataset. It takes some work first. A step-by-step way to do it.
topic: data
published: 2026-12-31
---

Years of customer questions with answers from people who know the product: it sounds perfect. The trouble is that tickets were written to close cases, not to teach.

## Check permission first

Look at what your privacy notice and customer contracts say about this use. Then [remove personal data](/blog/remove-personal-data/) before anyone starts working with the export.

## Choose which tickets

Not all of them. Good candidates:

- were solved, and stayed solved
- have a reply that explains something
- are recent enough that the answer still holds

Leave out one-line replies, tickets settled by phone, and anything that ended in a refund as a gesture, unless you want the model to offer those.

## Separate the thread

An export often has quoted emails, signatures, internal notes and automatic messages in one block. Split it into clean turns. Internal notes need particular care: they can be the most informative part, and must never end up in an answer to a customer.

## Watch for actions

"I've reset your account" was true when an agent wrote it. A model trained on that will claim to have reset accounts it can't touch.

Go through the replies and sort them:

- **Explains something:** keep.
- **Claims an action:** rewrite as what the customer can do, or as handing over to a person.
- **Relies on something unseen,** such as an account record: put that information in the prompt, or drop the example.

This is the mistake most likely to cause real trouble, so it deserves a full pass of its own.

## Rewrite to a standard

Ten agents have ten styles. Write a one-page guide covering greeting, length, tone and when to hand over. Then edit a few hundred of the best replies to match. A few hundred consistent examples will serve you better than twenty thousand raw ones.

## Facts belong elsewhere

Prices, delivery times and policies in old tickets will be out of date. Teach the model *how* to answer from tickets, and let it get the facts from your current help pages by [retrieval](/blog/fine-tuning-vs-rag/).

## Hold some back

Keep the most recent month as a [test set](/blog/build-a-test-set/). It is the closest thing you have to next month's questions.
