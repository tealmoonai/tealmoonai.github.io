---
title: Building AI for languages other than English
description: Why models are weaker in most of the world's languages, how to test yours, and what can be done with modest means.
topic: open-models
published: 2026-12-31
---

There are around 7,000 living languages. Language models are truly good at a few dozen. If yours isn't one of them, here is what is going on and what helps.

## Why the gap exists

**Less text.** Models learn from what is online, and a language with millions of speakers may have little of it.

**Uneven quality.** What exists is often machine translated or limited to religious and official texts, so everyday speech is missing.

**Costly tokens.** [Tokenizers](/blog/what-are-tokens/) built mostly on English cut other scripts into many small pieces. The same message costs more, runs slower and fills the context sooner.

**Few tests.** What isn't measured doesn't get fixed.

## Test before you trust the label

"Supports 100 languages" can mean anything. Ask a fluent speaker to check:

- Does it sound natural, or like a translation?
- Does it stay in the language, or slip into English or a related one?
- Is the level of politeness right?
- Can it handle the way people really type: mixed languages, Latin letters, local spelling?
- Does it know local things, or give American examples in translation?

## What helps

1. **Pick the right base.** Compare several models on your language. They differ more than English rankings suggest.
2. **More reading.** [Continued pretraining](/blog/continued-pretraining/) on good text in the language is the main way to improve fluency.
3. **Native examples.** A few thousand conversations written by speakers do more than many translated ones, which carry over English phrasing and assumptions.
4. **Mix in some English,** so that general ability isn't lost.

## A workaround

Translating the question to English, answering, then translating back can work for factual matters. It loses tone and local meaning, and two translations mean two chances for error.

## Work with speakers

Not only as labelers. Speakers know which dialect to choose, what would offend, and what people need. Ask for permission to use texts, credit people, and pay them.

## Our own position

Models for local languages are something TealMoon AI is **exploring**. We haven't released one, and Wind F1 is an English model. If you work on a language that is poorly served and have ideas or data to share, [we would like to hear from you](mailto:contact@tealmoonai.com).
