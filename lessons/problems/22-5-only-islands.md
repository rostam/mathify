---
title: Only islands
part: 22
blurb: What was announced in 2026.
---
::: theorem The Gaussian moat (announced in 2026)
For {a:every step length} the {g:Gaussian primes} fall into islands, and {a:no island has more than a fixed number of stones}.
:::

So nobody can walk to infinity, whether starting in the middle or anywhere else. The theorem says even more than was asked: for each step length there is one common limit for the size of **all** islands.

::: demo px-islands
Choose a place and a step length. Each island has its own colour.
:::

## A walker who gives too much away

The proof shows that a finite sieve can cut every way. Suppose somebody walked to infinity and avoided all the holes of the sieve. Look at the way at {g:a randomly chosen moment}. From the avoided holes one learns something about the place, a little from each prime. For a very long way these pieces of {a:information} add up to more than there can be. **So such a way does not exist.**

And because the sieve repeats, there is only a limited number of different islands. This gives the common limit.

## Has it been checked?

The theorem has been checked by computer in Lean. According to MathWorld, others have repeated the check independently. Bogdan Grechuk has explained the result for a wide audience. We found no full review by experts by 23 December 2026.

## What is still open

- How large can the islands become? The proof gives no number for a given step length.
- How wide are the moats at a given distance from the middle?

::: quiz
What does the theorem say about the islands?
- [x] For each step length there is a limit for their size
- [ ] There are only finitely many islands
> There are infinitely many islands, but each is small.

How does the proof lead to a contradiction?
- [x] An endless way would give away too much information
- [ ] An endless way would cross itself
> Information can be measured, and here there would be more of it than possible.
:::

::: recap
According to a paper from 2026 the Gaussian primes consist only of islands, for every step length. A repeating sieve separates them.
:::
