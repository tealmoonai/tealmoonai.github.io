---
title: Keeping company data private when using AI
description: Where your data goes at each step, the questions to ask a supplier, and simple rules a team will follow.
topic: teams
published: 2026-12-31
---

"Is it safe to put our data into AI?" can't be answered in general. Follow the data, step by step, and it becomes several smaller questions that can.

## Where data travels

1. **The prompt.** What is sent, and to whose computer?
2. **Logs.** Who keeps a copy, and for how long?
3. **Training.** May it be used to improve someone's model?
4. **Retrieval.** Which documents can the system read, and for whom?
5. **The model itself.** If you fine-tune on data, some of it may be [memorized](/blog/overfitting/).

## Questions for a supplier

- Do you train on our inputs? Is that the default, and is it in the contract?
- How long do you keep prompts and answers?
- Who on your side can read them?
- Which other companies process them, and in which countries?
- What happens to our data when we leave?

Get the answers in writing. Consumer and business versions of the same product often have different terms.

## Permissions are the usual leak

The most common internal accident isn't hacking. A company assistant is connected to a shared drive, and a new employee asks about salaries. The model did nothing wrong. It was given a document that the person shouldn't see.

Check access *before* documents reach the model, with the rights of the person asking.

## When to keep it in-house

For the most sensitive data, run an open model on your own machines. Then steps 1 to 3 stay within your walls. You take on the work of securing and updating it, so it isn't automatically safer. [Setting up a private assistant](/blog/private-offline-assistant/) lists the leaks that remain.

## Rules people will follow

A ten-page policy goes unread. Try one page:

- **Green:** public information, general questions. Use the approved tools freely.
- **Amber:** internal documents. Only in the company version.
- **Red:** customer records, passwords, health and pay data. Not in any AI tool without approval.

And provide a good approved tool. When there isn't one, people use their own accounts, and you lose sight of it all.

## How we work

For [custom projects](/custom/), customer data is used only to build that customer's model, under a written agreement. We don't train public models on it unless the customer agrees in writing. The details are in our [privacy policy](/privacy/).
