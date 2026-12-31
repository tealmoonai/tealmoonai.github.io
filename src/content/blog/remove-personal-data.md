---
title: Removing personal data before training
description: Models can repeat what they were trained on. How to find and replace names, contact details and other private information first.
topic: data
published: 2026-12-31
---

Once a detail has been trained into a model, you can't reach in and delete it. The practical time to remove personal data is before training.

This is general guidance and not legal advice. Laws such as the GDPR may set specific duties for you, so involve whoever handles privacy in your organization.

## What to look for

**Direct identifiers:** names, emails, phone numbers, addresses, account and ID numbers, card numbers.

**Less obvious ones:** usernames, order numbers that link back to a person, IP addresses, signatures, file names, links with an ID in them.

**Combinations.** "The only dentist in" followed by a small town is a person, though no name appears.

## Replace, don't delete

Removing a name leaves a broken sentence. Use a placeholder:

```text
Hi [NAME], we sent the refund to the card ending [CARD].
```

Keep them consistent, so that the same person is `[NAME_1]` throughout a conversation. Or swap in realistic invented values, which stops the model from learning to write "[NAME]" in real replies. If you do that, make sure they are truly invented.

## How to find it

1. **Patterns** for anything with a fixed shape: emails, phone numbers, card numbers.
2. **A recognition model** for names, places and organizations. Microsoft's open source Presidio combines both approaches.
3. **People.** Read a sample. Automatic tools miss unusual names, misspellings and languages they weren't built for.

Run the tools on your own machines. Sending raw personal data to an outside service in order to remove it defeats the purpose.

## Measure what gets through

Take 200 examples, mark every personal detail by hand, and see how many your process found. If it misses one in twenty and you have 10,000 examples, work out what that means before going ahead.

## Ask whether you need it at all

The safest data is the data you never collected. If free-text notes aren't needed for the task, leave them out entirely.

And lower the odds of leaks further by avoiding [overfitting](/blog/overfitting/) and removing duplicates, since text that a model has seen many times is the text it is most likely to repeat.
