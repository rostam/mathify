---
title: Curves on a clock
part: 5
blurb: Counting points in a finite world, and the echo of holes that appears there.
---
Four hours after 10 o'clock it is 2 o'clock. On a clock, 10 + 4 = 2. You already know how to do arithmetic in a world with finitely many numbers.

Use a clock with a {a:prime number} of hours, $p$, numbered from 0. You can add, subtract, multiply, and even divide by anything except 0. So all our equations still make sense.

There are only $p$ values for $x$ and $p$ for $y$. So a "curve" is now a scatter of dots on a small board, and we can simply count them.

::: demo clock
The dots are the solutions of $y^2 = x^3 - x + 1$. Change the clock.
:::

## Guessing the count

It looks random. Let us make a guess. For each $x$, about half the time the right side is a square, which gives 2 values of $y$, and about half the time it is not, which gives none. So on average there is 1 per $x$. With the point at infinity, the guess is $p + 1$.

The guess is usually wrong. What is remarkable is how small the error is.

::: theorem Hasse’s Theorem (1933)
The number of points on an {g:elliptic curve} over a clock with $p$ hours differs from $p + 1$ by at most {a:$2√p$}.
:::

On a clock with a million or so hours, the error is at most about 2000. The dots look scattered at random, yet the total is kept on a short leash.

## Where did the 2 come from?

André Weil proved a version for all smooth curves: the error is at most $2g√p$, where $g$ is the {g:genus}. Holes! On a clock there is no surface, no doughnut, nothing to stretch. Only a few dots on a board. Yet the count knows how many holes the *complex* version of the curve has.

In 1949 Weil conjectured that the same happens in every dimension. To prove it, people had to invent a notion of "hole" that makes sense for a scatter of dots. That project drove Alexander Grothendieck to rebuild the subject from the ground up, and Pierre Deligne completed the proof in 1974.

::: theorem The Weil Conjectures (proved 1974)
For smooth projective {g:varieties} in any dimension, the {a:number of solutions} in finite number systems is governed by the {g:holes} of the matching complex shape.
:::

::: precise
For a smooth projective curve $C$ of genus $g$ over a field with $q$ elements, the number of points $N$ satisfies $|N - (q + 1)| ≤ 2g√q$. This is the analogue of the Riemann hypothesis for the zeta function of $C$. The original Riemann hypothesis is still open.
:::

::: quiz
On a clock with 5 hours, what is 3 × 4?
- [x] 2
- [ ] 12
- [ ] 0
> 12 hours on a 5-hour clock: go round twice (10) and 2 are left.

A smooth curve with no holes, over a clock with $p$ hours, has how many points?
- [x] Exactly $p + 1$
- [ ] About $p + 1$, with some error
> With $g = 0$ the allowed error is zero.
:::

::: recap
Even in a finite world of dots, the number of solutions remembers the holes in the complex shape.
:::
