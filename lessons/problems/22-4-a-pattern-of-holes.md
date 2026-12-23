---
title: A pattern of holes
part: 22
blurb: A sieve that repeats.
---
How can one say something about **all** primes at once? With an old idea: the sieve. Cross out the multiples of 5, then those of 13, and so on. What is left contains all large primes, and other numbers too.

In the plane, cross out all multiples of $2 + i$ and of $2 − i$. {a:16 of 25} numbers remain, in {g:a pattern that repeats} every 5 steps. Then come the parts of 13, then those of 17.

::: demo px-sieve
Add primes to the sieve. How much is left?
:::

The remaining numbers become fewer and fewer. And the pattern always repeats, though in longer and longer steps. **This is the great advantage:** the primes themselves are unruly, but a sieve with finitely many primes is as regular as wallpaper.

::: theorem The sieve empties the plane
With enough primes of {a:remainder 1 modulo 4}, the share of {g:numbers that remain} becomes {a:as small as you like}.
:::

But few numbers can still form a path! A thin line through the plane takes hardly any room, and yet it leads to infinity. So it is not enough that little is left. You must also show that it **does not hang together**.

::: precise
The parts of a prime $p = 1$ modulo 4 each remove one of $p$ residue classes. The remaining share is the product of $(1 − 1/p)^2$, which tends to 0, because the sum of $1/p$ over these primes diverges (Dirichlet).
:::

::: quiz
What is the advantage of a finite sieve?
- [x] What remains has a repeating pattern
- [ ] Only primes remain
> Other numbers remain too, but the pattern is regular.

Why is it not enough that few numbers remain?
- [x] Even a thin line can lead to infinity
- [ ] The primes are even fewer
> What counts is whether the rest hangs together.
:::

::: recap
Crossing out the multiples of finitely many primes gives a repeating pattern. Little is left, but that alone does not rule out a path.
:::
