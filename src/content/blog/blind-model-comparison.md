---
title: Comparing two models blind
description: Knowing which answer came from the new model changes how you read it. A short method, with code, for a fair comparison.
topic: evaluation
published: 2026-12-31
---

If you know which model wrote which answer, you will find reasons to like the one you expected to win. Everyone does. The cure is easy: hide the names.

## The method

1. Take 40 to 100 prompts from real use.
2. Get an answer from each model with the same settings.
3. For each prompt, put the two in random order, labeled A and B.
4. Pick A, B or a tie. Don't linger.
5. Only then reveal which was which.

## In code

```python
import csv
import random

random.seed(1)
with open("compare.csv", "w", newline="", encoding="utf-8") as sheet, \
     open("key.csv", "w", newline="", encoding="utf-8") as key:
    sheet_rows, key_rows = csv.writer(sheet), csv.writer(key)
    sheet_rows.writerow(["id", "prompt", "A", "B", "choice"])
    for i, prompt in enumerate(prompts):
        pair = [("old", old[i]), ("new", new[i])]
        random.shuffle(pair)
        sheet_rows.writerow([i, prompt, pair[0][1], pair[1][1], ""])
        key_rows.writerow([i, pair[0][0], pair[1][0]])
```

Hand out `compare.csv` and keep `key.csv` to yourself.

## Is the result real?

Leave out the ties and count wins. If the models were equally good, each would win about half. Here is roughly how many wins it takes before chance becomes an unlikely explanation:

| Decided pairs | Wins needed |
| --- | --- |
| 20 | 15 |
| 40 | 27 |
| 60 | 39 |
| 100 | 61 |

So 22 to 18 out of 40 shows nothing, however pleasing.

## Things that give it away

If one model always uses bullet points, you will soon know which is which. You can strip the formatting before comparing, unless formatting is part of what you are judging.

Length works the same way. Note the average length of each. If the winner's answers are twice as long, ask whether people preferred the content or the volume.

## Look past the winner

Go through the losses of the model you plan to use. If they share a theme, such as longer questions or one topic, you know what to work on. A model that wins 65 percent of the time and fails badly on the rest may still be the wrong choice.

For how to brief the people judging, see [running a small human evaluation](/blog/human-evaluation/).
