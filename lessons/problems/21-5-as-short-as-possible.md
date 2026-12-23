---
title: As short as possible
part: 21
blurb: What was announced in 2026.
---
We know that some fractions need about {a:double logarithm} many pieces. Erdős suspected in 1950 that this is **always enough**. But his own method needed far more, and in 1985 Michael Vose could only halve the distance, so to speak.

::: theorem Short Egyptian fractions (announced in 2026)
Every {g:fraction with denominator $b$} is a sum of at most {a:a fixed number times $log log b$} different unit fractions.
:::

::: demo px-loglog
Choose the number of digits of the denominator. Compare how the three limits grow.
:::

## Large numbers with many divisors

The trick is to write the fraction with a **larger denominator that has very many divisors**. Then the number on top only has to be written as a sum of few divisors. The proof chooses suitable divisors at random and shows that some choice works for nearly all numerators at once. The few exceptions are then repaired step by step.

## Has it been checked?

The proof has been checked by computer in Lean. And here people did more: Thomas Bloom and Wouter van Doorn, two experts on such questions, have written **a simplified version in their own words**. They say that the original paper is hard to read and contains much that is not needed. Their account confirms the result.

## What is still open

- How large is the fixed number exactly?
- Is 4/n always a sum of three unit fractions?
- Does the greedy method with odd denominators always end?

::: quiz
What did Erdős suspect?
- [x] That very few pieces are always enough
- [ ] That some fractions cannot be written in this way
> Everyone knew that each fraction can be written like this. The question was how briefly.

What helps to find short sums?
- [x] A denominator with many divisors
- [ ] A denominator that is prime
> Then the number on top can be put together from few divisors.
:::

::: recap
According to a paper from 2026, an extremely small number of unit fractions is always enough. Two experts have rewritten the proof and simplified it.
:::
