---
title: How many can you keep?
part: 2
blurb: From colours to crowds.
---
Now a harder question. Forget the colours and just *choose* some numbers. You want as many as possible, but no three of them may be evenly spaced.

::: demo px-keep
Raise the limit. The figure shows a largest choice without three evenly spaced numbers.
:::

Up to 30 you can keep only 12. The higher you go, the smaller your share becomes. Is that always so?

Klaus Roth proved it in 1953 for runs of three. **Endre Szemerédi** proved it in 1975 for runs of any length. His proof is one of the great works of the last century.

::: theorem Szemerédi's Theorem (1975)
If a set contains a {a:fixed share} of all whole numbers, even if it is only one in a million, then it contains {g:evenly spaced runs} of every length.
:::

This is stronger than the colour theorem. If you paint with ten colours, one of them must cover at least a tenth of the numbers. The theorem then finds runs in that colour.

But many interesting sets have *no* fixed share. The primes, for example, get rarer and rarer, and their share goes to zero. For them Szemerédi's Theorem says nothing. That gap is what this course is about.

::: precise
Let $r_k(N)$ be the largest size of a subset of $1, …, N$ without a progression of length $k$. The theorem says that $r_k(N)/N → 0$ for every $k$.
:::

::: quiz
Every hundredth number is in a set. What follows?
- [x] It contains evenly spaced runs of every length
- [ ] Nothing, one per cent is too little
> Any fixed share is enough.

Why does the theorem say nothing about primes?
- [x] Their share of all numbers goes to zero
- [ ] Primes are odd
> Among large numbers primes are as rare as you like.
:::

::: recap
A set with a fixed share of all numbers contains runs of every length. Sets that thin out are not covered.
:::
