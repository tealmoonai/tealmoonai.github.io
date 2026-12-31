---
title: How to test a RAG system, one part at a time
description: When an answer is wrong, was it the search or the model? How to measure the two separately and know what to fix.
topic: evaluation
published: 2026-12-31
---

A RAG system has two halves. One finds passages, and the other writes an answer from them. If you only test the final answer, you know something is wrong and not what.

## Make a test set with sources

For fifty questions, note the answer *and* which document contains it. Include ten questions your documents don't answer, since those reveal the most.

## Part 1: did the search find it?

Ignore the model for now. For each question, look at the passages returned:

- **Hit rate:** how often is the right passage among the top 5?
- **Rank:** how high up is it?

If the right passage isn't found, nothing after this point can save the answer. A hit rate of 70 percent means roughly 30 percent of answers are lost before the model starts.

**Common fixes:** combine keyword search with meaning-based search, since names and product codes need the former. Cut documents at headings, not in mid-sentence. Add the document title to each passage.

## Part 2: did the model use it well?

Now hand the model the *right* passage, whatever the search found. Check two things:

- **Correct:** does it match the known answer?
- **Grounded:** is every claim supported by the passage?

An answer can be true and ungrounded, because the model knew it already. That is luck, and it will fail you on the next question.

**Common fixes:** firmer instructions to use only the passage, fewer passages, or [fine-tuning](/blog/what-is-fine-tuning/) on examples that stay within the source.

## Read the two together

| Search | Answer | What to do |
| --- | --- | --- |
| Good | Good | Look elsewhere |
| Bad | Good | Fix the search |
| Good | Bad | Fix the prompt or model |
| Bad | Bad | Search first |

## The ten with no answer

The correct reply is "that isn't in the documents". Count how often you get it. Many systems do badly here, since search always returns *something* and the model tries to make use of it.

## When documents change

Run the test again after large updates. New documents can push the right passage out of the top 5, even though nothing in the code was touched. Add the check to your [regression tests](/blog/regression-tests-for-prompts/).
