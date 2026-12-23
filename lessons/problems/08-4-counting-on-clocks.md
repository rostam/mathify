---
title: Counting on clocks
part: 8
blurb: A discovery with one of the first computers.
---
In the early 1960s Bryan Birch and Peter Swinnerton-Dyer had an idea in Cambridge. If a curve has *many* points with fractions, then it should also have *many* points on **clocks**.

On a clock with $p$ hours there are only finitely many numbers. So you can simply count how many pairs $(x, y)$ fulfil the equation there. One expects about $p$. If there are more again and again, that is a hint.

So they multiplied, for prime after prime, the number of points divided by $p$, on one of the first computers.

::: demo px-counts
Take more and more primes. How fast does the product grow for each curve?
:::

What they saw was amazing. For curves of rank 0 the product stays more or less level. For rank 1 it grows, for rank 2 it grows faster, and so on. **The clocks know the rank.**

::: theorem The Birch and Swinnerton-Dyer conjecture (1965)
The {a:rank} of an {g:elliptic curve} can be read off from the counts on all clocks: it is the {a:order of the zero} of a function that is built from them.
:::

This function is called $L(s)$ and is a relative of the zeta function from [the Riemann course](@6.2). Its value at $s = 1$ corresponds to the product of the clocks, turned upside down. If the product grows, the function is zero there. The faster it grows, the "flatter" the function lies at zero.

::: precise
$ord_{s=1} L(E, s) = rank E(ℚ)$. Heuristically the product of $N_p/p$ over $p ≤ x$ grows like $C (log x)^r$. The refined form also predicts the first nonzero coefficient.
:::

::: quiz
What did Birch and Swinnerton-Dyer count?
- [x] Points on clocks with a prime number of hours
- [ ] Points on the drawn curve
> On a clock there are only finitely many, so you can count them all.

What happens for a high rank?
- [x] The product of the counts grows quickly
- [ ] The product goes to zero
> Many real points leave traces on every clock.
:::

::: recap
Count the solutions on every clock. According to the conjecture, the growth of these counts gives away the rank.
:::
