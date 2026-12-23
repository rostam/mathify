---
title: No machine for fractions either
part: 9
blurb: What was announced in 2026.
---
In the autumn of 2026 OpenAI published a proof that there is no method for fractions either. This was one of the few famous claims in the collection **without** a computer check. So it was good news when in November Manjul Bhargava and Ashay Burungale, two leading number theorists, gave a proof of their own. It is inspired by the first, but goes another way and proves even more.

::: theorem Hilbert's tenth problem for fractions (2026)
There is no {a:method} that decides for every {g:equation} whether it has a solution in fractions.
:::

::: theorem Bhargava and Burungale (2026)
There is an {g:equation} that singles out the {a:whole numbers} among the fractions, using only "there is".
:::

That is the missing step from the last lesson.

## The idea: a curve as a ruler

How do you build whole numbers out of fractions? With an elliptic curve, as in [the course on Birch and Swinnerton-Dyer](@8.2). Take one with rank 1. Its points are $P, 2P, 3P, 4P$ and so on. They have fractions as coordinates, but they are **numbered with whole numbers**. And adding points means adding their numbers.

::: demo px-ruler
Choose two numbers. The line through their points finds the sum.
:::

So adding is easy to describe by equations. *Multiplying* is the hard part. For that the proof uses deep results on elliptic curves and also the [Green–Tao Theorem](@2.4) about patterns in the primes.

## Has it been checked?

The first proof has no Lean version. The second was written by people for people and posted as a preprint in November 2026. It has not yet appeared in a journal.

## What is still open

- For which **other** worlds of numbers, between whole numbers and fractions, is there a method?
- How many unknowns does an equation need before no method exists? A single unknown is easy.

::: quiz
What do the points P, 2P, 3P replace?
- [x] The whole numbers
- [ ] The primes
> They have fractions as coordinates but whole numbers as names.

What is special about the second proof?
- [x] It shows that an equation can recognise whole numbers
- [ ] It was checked in Lean
> That is more than was needed for Hilbert's question.
:::

::: recap
There is no method for equations in fractions either. A curve serves as a ruler on which whole numbers can be marked.
:::
