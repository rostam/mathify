---
title: Without luck
part: 29
blurb: What was announced in 2026.
---
Reingold's method works if one can go both ways. With **one-way streets** it fails. And chance itself has a hard time there: in the figure every wrong turn leads back to the start.

::: demo px-oneway
Choose the length of the way. How many steps does a random walker need?
:::

Yet this maze is no evidence against removing luck. For in BPL the dice must lead to the goal **quickly**. The question is only about calculations in which chance really works.

::: theorem Small memory needs no luck (announced in 2026)
Every task that can be solved with {g:a tiny notebook and dice} in reasonable time can also be solved {a:without dice} and with a tiny notebook.
:::

In short: {a:L = BPL}. For the first time this kind of luck has been removed for a whole class of tasks, without any unproved assumption.

## Averages instead of dice

Instead of throwing dice, the new method **calculates the chance** of getting to the goal, up to a tiny error. For this it would have to multiply large tables of chances, and the notebook is much too small for them. The paper describes how to compute only rough values, correct their errors again and again, and use the same bit of memory many times. It has 108 pages.

## Has it been checked?

The main statement, that the two classes are equal, has been checked by computer in Lean. The more exact statements about the running time were not. Ran Raz of Princeton told Scientific American that he had seen no promising way before. We found no full review by 23 December 2026.

## What is still open

- Is luck unnecessary for **fast** calculations as well, if memory does not matter? Most experts believe so. This is the question whether P = BPP.
- Can one always find a way through one-way streets with a tiny memory? This is the question whether L = NL.
- Is the new method any good in practice? It is not made for that.

::: quiz
What does L = BPL mean?
- [x] With tiny memory dice give no advantage
- [ ] Dice are always useless
> For fast calculations with much memory the question is open.

How does the method replace the dice?
- [x] It calculates the chance of success
- [ ] It throws the same dice again and again
> If the chance is known well enough, the answer is clear.
:::

::: recap
According to a paper from 2026 a computer with a tiny memory needs no luck. For computers with much memory the question is open.
:::
