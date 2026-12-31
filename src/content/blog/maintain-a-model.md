---
title: Looking after a model once it is live
description: Models don't wear out, but the world around them moves. What to watch, when to retrain, and how to change versions safely.
topic: teams
published: 2026-12-31
---

The weights of a model never change on their own. A year later it gives the same answers, and that is the problem: the questions have moved on.

## What drifts

- **Your world.** New products, new policies, new names.
- **Your users.** They learn what it can do and ask harder things.
- **The parts around it.** An updated library, a changed prompt, a new document format.

None of these causes an error message. Quality slips quietly.

## What to watch

**Weekly**
- Read twenty random conversations.
- Look at complaints and thumbs down.
- Check how often it hands over to a person, or says it doesn't know. A jump in either direction means something.

**Monthly**
- Run the [test set](/blog/build-a-test-set/), with some new questions from the past month.
- Look at the kinds of requests. Is there a topic that didn't exist before?

**Every six months**
- Compare with current open models. Has a better base come out?
- Ask whether it is still worth having.

## When to retrain

Not by the calendar. Retrain when the test score has dropped, when a new kind of request keeps failing, or when a better base passes your tests.

First check for a cheaper fix. New facts belong in your [documents](/blog/fine-tuning-vs-rag/), and a new rule may only need a line in the prompt.

## Changing versions safely

1. Give each version a name that ties together model, adapter, prompt, settings and data.
2. Run the full [evaluation](/blog/evaluate-a-fine-tuned-model/) against the version in use.
3. Send it a small share of traffic first.
4. Keep the old one ready, and practice switching back before you need to.

Change one thing at a time. If you update the base, the data and the prompt together and quality falls, you won't know why.

## Name an owner

One person, by name, who reads the weekly sample and has the authority to switch it off. Shared responsibility for this tends to become nobody's.

## Write it down

Keep a short log: date, what changed, why, and the test score. When someone asks in a year why it answers as it does, that page will be the only record there is.

And when a model is no longer needed, retire it properly: tell people, switch it off, and delete the data you no longer have a reason to keep.
