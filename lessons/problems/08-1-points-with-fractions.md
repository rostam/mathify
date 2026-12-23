---
title: Points with fractions
part: 8
blurb: An old game with circles.
---
Draw a circle with radius 1. The point (3/5, 4/5) lies exactly on it, and both its coordinates are fractions. Are there more such points? How do you find them?

A trick more than two thousand years old: start at the leftmost point $(-1, 0)$ and draw a line whose slope is a fraction. It meets the circle in one more point. **That point always has fractions as coordinates.**

::: demo px-slope
Choose a slope. The second point gives you a right-angled triangle with whole sides.
:::

So you get *all* points with fractions, one for each slope. There are infinitely many, and we have a complete list. From (3/5, 4/5) you get the triangle with the sides 3, 4 and 5.

::: theorem All points on the circle
The {g:points with fractions} on the unit circle are exactly {a:$((1 - t^2)/(1 + t^2), 2t/(1 + t^2))$} for fractions $t$, together with $(-1, 0)$.
:::

For equations with squares the matter is therefore settled: either there are no such points at all, or one gives you all the others. But what happens with **cubes**, one step further? There the trick breaks down. And there begins one of the deepest questions in mathematics.

::: precise
A smooth conic with one rational point is isomorphic to the projective line over the rationals. By the Hasse–Minkowski theorem one can decide whether it has a rational point.
:::

::: quiz
What do you need to find all points on the circle?
- [x] One point and all slopes that are fractions
- [ ] A computer
> Each slope gives exactly one more point.

What does (5/13, 12/13) give you?
- [x] A right-angled triangle with sides 5, 12 and 13
- [ ] A square
> 25 + 144 = 169.
:::

::: recap
On a circle, one point with fractions leads to all others, by lines with fractional slope. For cubes this is no longer so easy.
:::
