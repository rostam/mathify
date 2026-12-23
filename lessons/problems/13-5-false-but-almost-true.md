---
title: False, but almost true
part: 13
blurb: What was announced in 2026.
---
On 6 October 2026 OpenAI published a long paper with a short message.

::: theorem Hadwiger's conjecture is false (announced in 2026)
There are {g:huge networks without three strangers} that need at least {a:0.5 × n} colours but hide only a clique of about {a:0.35 × n} dots.
:::

::: demo px-gap
Compare the two amounts. What would Hadwiger have expected?
:::

So there is another reason for many colours, one without a hidden clique.

## How do you build something like that?

The exceptions are found with **controlled chance**. The authors decide by chance who is a stranger to whom, but with rules that forbid three strangers. Then they show that a large hidden clique would need so many lucky coincidences that it practically never occurs. If something almost never happens, there is at least one case in which it does not.

It follows that the networks exist. But **nobody has seen one**. The paper does not say how large they are, only that they are large enough.

## The good news

Two days earlier Sergey Norin and Raphael Steiner had announced the opposite direction: the hidden clique can only be smaller by **a fixed factor**. They say openly that an AI model of OpenAI developed the proof under their guidance. The mathematician Bogdan Grechuk sums it up like this: Hadwiger's conjecture is false but almost true.

## Has it been checked?

The counterexample has been checked by computer in Lean, for ordinary colourings. By 23 December 2026 we found no independent check by an expert on networks.

## What is still open

- What is the smallest exception? Can one write it down?
- Is the conjecture true for $k = 7$?
- How large is the best factor? It is at least 1.44.

::: quiz
What do the new networks show?
- [x] Many colours can be needed without a large hidden clique
- [ ] The Four Colour Theorem is false
> For maps nothing changes. The Four Colour Theorem remains proved.

Has one of these networks been written down?
- [x] No, only their existence is shown
- [ ] Yes, it has 12 dots
> Chance proves that there is one, without naming it.
:::

::: recap
According to a paper from 2026 Hadwiger's conjecture is false for huge networks. According to other papers it is true up to a fixed factor.
:::
