---
title: What is RLHF? Learning from human feedback
description: The method that turned text predictors into helpful assistants, in plain words, along with its problems and what people use now.
topic: preference-tuning
published: 2026-12-31
---

RLHF stands for reinforcement learning from human feedback. It is how people's judgments about answers get turned into a change in the model.

## The three stages

1. **Supervised fine-tuning.** People write good answers, and the model learns to imitate them.
2. **A reward model.** People compare pairs of answers. A second model is trained to predict which one they would prefer, and gives any answer a score.
3. **Reinforcement learning.** The main model writes answers, the reward model scores them, and training makes high-scoring answers more likely.

The reward model matters because asking a person after every attempt would be far too slow. It stands in for them. See [what is a reward model](/blog/what-is-a-reward-model/).

## The leash

Left alone, the main model would find odd text that scores well and means little. So a penalty is added for moving too far from the model it started as. The balance between reward and penalty is one of the harder things to get right.

## What it is good at

Imitation can only be as good as the examples. With feedback, a model can improve on them, because recognizing a good answer is easier than writing one. It also learns from its own mistakes rather than from someone else's perfect text.

## What goes wrong

- **Reward hacking.** The model learns to please the scorer instead of the person, often through length or confident tone.
- **Flattery.** People rate agreement highly, so models learn to agree.
- **Cost.** It means training and holding several models at once, with settings that interact.
- **Whose preferences?** The result reflects the people who did the rating, and the instructions they were given.

## What people use now

[DPO](/blog/what-is-dpo/) learns from the same kind of comparisons without a separate reward model or a reinforcement learning loop. For small teams it is usually the better first choice.

Reinforcement learning hasn't gone away. It is widely used where answers can be checked automatically, such as math and code. That needs no human rater at all. We describe one such method in [what is GRPO](/blog/what-is-grpo/).
