---
title: Why your training data needs whole conversations
description: Models trained only on single questions lose the thread by the second message. How to write multi-turn examples that teach memory.
topic: data
published: 2026-12-31
---

A model trained only on one question and one answer can look great in testing, then stumble the moment someone writes "and what about the second one?"

## What single turns don't teach

- **Following references.** "Make it shorter." Make what shorter?
- **Keeping to a limit** set earlier, such as "I'm vegetarian".
- **Accepting correction** without starting over or apologizing for a paragraph.
- **Asking a question** when something is missing.
- **Changing topic** when the user does.

All of these depend on earlier messages, so they can only be learned from examples that have some.

## What a useful example looks like

```json
{"messages": [
  {"role": "user", "content": "Suggest a name for a tea shop"},
  {"role": "assistant", "content": "Low Tide Tea."},
  {"role": "user", "content": "Nice, but no sea theme"},
  {"role": "assistant", "content": "Second Steep."},
  {"role": "user", "content": "Explain it in one line"},
  {"role": "assistant", "content": "Good leaves are worth brewing twice."}
]}
```

The last answer only makes sense if the model has followed everything before it. If you could delete the earlier turns without harm, the example is really a single turn.

## How many

You don't need every example to be long. As a starting point, make a third to a half of them two to six turns. Add a few longer ones if your users have long chats.

## Which turns to train on

Usually all the assistant's messages count. If an early one is weak and exists only to set up a later correction, train on the final reply alone. [Loss masking](/blog/loss-masking/) explains how.

## Where to get them

Real conversations are best, with permission and with personal details removed. Public sets can help too: Wind F1's supervised stage used multi-turn chats from OpenHermes 2.5 and OpenAssistant.

If you write your own, have two people play the parts. One person writing both sides makes the user far too clear and cooperative.

## Test it the same way

Include conversations in your test set, with a check on the final turn. "Did it remember the vegetarian limit five messages later?" is easy to score, and one-question tests will never show it.
