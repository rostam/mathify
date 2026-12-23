---
title: The twin that is easy
part: 7
blurb: The same law for formulas has a short proof.
---
Mathematicians like to compare whole numbers with **polynomials**, formulas such as $x^2 - 1$. You can add, multiply and factorise both of them. In place of primes, polynomials have {g:zeros}. In place of size, they have a {a:degree}, the highest power.

So what does abc mean for polynomials? *If $a + b = c$, there must be many different zeros.*

::: demo px-roots
Change the power. The dots are all the different zeros of the three formulas together.
:::

In the figure $a = x^n$, $b = 1 - x^n$ and $c = 1$. The first has a zero at 0, repeated $n$ times. The second has $n$ different zeros on a circle. Together that is $n + 1$. It is always **one more than the degree**, and it cannot be less.

::: theorem The Mason–Stothers Theorem (1981)
If $a + b = c$ for {g:polynomials} without a common zero, then the number of {a:different zeros} is larger than the {a:degree}.
:::

The proof takes half a page. The key is the **derivative**, which measures how a formula changes. Where a formula has a repeated zero, the derivative is zero as well. That puts a tight limit on repetition.

For whole numbers there is no derivative. You cannot say how 7 "changes". That is why the easy twin helps us guess what is true, but not to prove it.

::: precise
For coprime polynomials over the complex numbers, not all constant, with $a + b = c$: $max deg ≤ n_0(abc) - 1$. The proof uses the Wronskian $ab' - a'b$.
:::

::: quiz
What takes the place of the primes?
- [x] The zeros
- [ ] The powers
> Every polynomial splits into factors, one for each zero.

Why does the proof not work for whole numbers?
- [x] Numbers have no derivative
- [ ] There are too many numbers
> Nobody knows what the change of a number should be.
:::

::: recap
For polynomials the law is an easy theorem, thanks to the derivative. For numbers this tool is missing.
:::
