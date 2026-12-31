---
title: An AI assistant for your company's documents
description: Most of the work is in the documents, not the AI. How to plan a useful internal assistant and avoid the common disappointments.
topic: teams
published: 2026-12-31
---

"Ask our wiki anything" is one of the most popular AI projects. It is also one that often gets a great demo and no users three months later. The cause is usually the wiki.

## The documents come first

If three pages give three different travel limits, a model can't know which is right. It will choose one and sound sure.

You don't need to tidy everything. Choose one area with a clear owner, such as HR policies or product setup, and in it:

1. Delete or archive what is out of date.
2. Settle contradictions.
3. Note an owner and a review date on each page.
4. Write down what everybody asks and nobody has recorded.

That is useful even if the assistant never gets built.

## How it should work

This is a job for [retrieval](/blog/fine-tuning-vs-rag/), not for training. A search finds the passages and the model answers from them. Three things matter:

- **Show sources.** Link the page behind each answer. People can check, and errors in documents get found.
- **Respect permissions.** Search only what the person asking may open. See [keeping data private](/blog/keep-data-private/).
- **Admit gaps.** "I couldn't find this. Ask the HR team" beats a guess.

## Where fine-tuning fits

Later, perhaps. If the model finds the right page but misreads your terms, or won't stay within the source, training on good examples can help. Do it once search works well.

## Put it where people are

A separate website gets forgotten. An assistant inside the chat tool your company already uses gets asked.

## The questions are gold

The log of unanswered questions is a list of what your documentation lacks. Go through it each month and write the missing pages. Many teams find this more valuable than the answers.

(Tell people that questions are logged, and don't use the log to watch individuals.)

## Test before launch

Collect fifty real questions from new employees, who still notice what is confusing. Check the search and the answers [separately](/blog/evaluate-a-rag-system/). If eight in ten are right and the rest admit they don't know, you have something people will come back to.
