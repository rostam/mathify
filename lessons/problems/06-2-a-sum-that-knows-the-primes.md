---
title: A sum that knows the primes
part: 6
blurb: Euler's golden key.
---
Take all the numbers, raise them to a power $s$, turn them upside down and add:

$$ζ(s) = 1 + 1/2^s + 1/3^s + 1/4^s + …$$

This is the **zeta function**. For $s = 2$ the sum is $1 + 1/4 + 1/9 + …$, and Euler found its value: $π^2/6$. There are no primes to be seen here. But in 1737 Euler discovered that the same number can be written in a second way.

::: demo px-zeta
Choose s. Add numbers on one side, multiply primes on the other.
:::

::: theorem Euler's product (1737)
The {a:sum over all numbers} equals a {a:product over all primes}: for each prime $p$ it has the factor $1/(1 - 1/p^s)$.
:::

Why? Because every number is a product of primes in exactly one way. If you multiply out the right side, every number appears exactly once. So the zeta function knows all the primes. It is a **bridge** between adding and multiplying.

As $s$ gets close to 1, the sum grows beyond every limit. So the product must too. Hence there must be infinitely many primes. A question about primes was answered with a formula.

Bernhard Riemann had the next idea, in 1859. He allowed $s$ to be not just an ordinary number but a **point in the plane**.

::: precise
For $s > 1$: $ζ(s) = Σ n^{-s} = Π (1 - p^{-s})^{-1}$. The identity expresses unique factorisation.
:::

::: quiz
Why does the product give every number once?
- [x] Every number splits into primes in exactly one way
- [ ] Because there are infinitely many primes
> 12 appears only as 2 × 2 × 3.

What does the zeta function connect?
- [x] All whole numbers with the primes
- [ ] Circles with squares
> One side adds up all numbers, the other multiplies over primes.
:::

::: recap
The zeta function is a sum over all numbers and also a product over all primes. So it contains the secrets of the primes.
:::
