---
title: Patterns in the primes
part: 2
blurb: The special case that made history.
---
The primes are a thick set. If Erdős was right, they must contain evenly spaced runs of every length. Can you find some?

::: demo px-primeruns
Choose a length. The figure shows an evenly spaced run of primes.
:::

It gets hard quickly. For ten primes the steps are already 210. In 2019 a run of 27 primes was found with a lot of computing time.

In 2004 **Ben Green and Terence Tao** proved that there is no end to it.

::: theorem The Green–Tao Theorem (2004)
The {a:primes} contain {g:evenly spaced runs} of every length.
:::

How did they do it, if Szemerédi's Theorem does not apply? They found a set around the primes that is a little larger and *looks random*. The primes have a fixed share **of that set**. Then they showed that Szemerédi's Theorem still works inside such a random-looking world.

So the primes were settled. But the proof used a lot of special knowledge about primes. The question of Erdős asks for more: is being *thick* enough, with no other information? He offered 3,000 dollars for the answer.

In 2020 Thomas Bloom and Olof Sisask settled the case of **three** in a row. In 2023 Zander Kelley and Raghu Meka gave a strikingly better result for it. For four and more, the question stayed open.

::: precise
Green and Tao use a relative Szemerédi theorem: progressions exist in every set with positive relative density in a pseudorandom measure.
:::

::: quiz
Why can the step in a long run of primes not be small?
- [x] Otherwise some member would be divisible by a small number
- [ ] Because primes are far apart
> In a run of ten, a step that is not a multiple of 2, 3, 5 and 7 soon hits a multiple of one of them.

What did Green and Tao use?
- [x] A random-looking set in which the primes have a fixed share
- [ ] A computer search
> A search can only ever find finitely many runs.
:::

::: recap
The primes contain evenly spaced runs of every length. The proof needs special knowledge about primes.
:::
