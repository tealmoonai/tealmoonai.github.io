---
title: Dataset licenses: what to check before you train
description: "It was on Hugging Face" isn't a license. A short guide to common terms and to keeping a record you can rely on later.
topic: data
published: 2026-12-31
---

Public doesn't mean free to use. A dataset can be one click away and still not allow what you have in mind. This is a practical overview, not legal advice.

## Common licenses

| License | In short |
| --- | --- |
| CC0 | Do as you like |
| CC BY | Give credit |
| CC BY-SA | Give credit, and share adaptations under the same terms |
| CC BY-NC | No commercial use |
| Apache 2.0, MIT | Permissive, keep the notice |
| ODC-BY | Give credit, written for databases |

How "share alike" applies to a model trained on such data is still debated. If your business depends on the answer, ask a lawyer.

## Look one level down

The license on the page covers what the uploader could grant. Check what the dataset was made from:

- **Scraped pages** may still belong to their authors.
- **Model output** may be limited by the terms of the service that wrote it.
- **Collections** can contain parts with different licenses. The strictest part affects how you may use the whole.

If the page doesn't say where the data came from, treat that as a warning.

## No license means no permission

Without a license, the default is that rights are reserved. You can ask the author, and many will simply add one. Otherwise choose something else.

## Personal information

A license doesn't settle privacy. A dataset of real messages can be properly licensed and still contain [personal data](/blog/remove-personal-data/) you shouldn't be handling.

## Keep a record

For each source, write down:

1. Name, link and version or commit
2. License, plus a saved copy of its text
3. The date you downloaded it
4. What you used it for
5. Which models it went into

It takes five minutes per dataset. It is also hard to rebuild a year later, when pages have changed or disappeared.

## Say what you used

List your datasets in your [model card](/blog/write-a-model-card/). People who build on your model need the information to make their own decision. We list ours on the Wind F1 [model page](https://huggingface.co/tealmoon/wind-f1-8b-crisp-lora), with a note to review the terms of the base model and the data before distributing it.
