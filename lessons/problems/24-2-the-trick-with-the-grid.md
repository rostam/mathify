---
title: The trick with the grid
part: 24
blurb: One distance, many directions.
---
In a grid of squares each point has 4 neighbours at distance 1. But look at {a:distance √5}: that is a knight's move in chess, 2 to one side and 1 to the other. There are {g:8} of them! For distance √65 there are even 16, because 65 = 1 + 64 = 16 + 49.

::: demo px-knight
Choose the square of the distance. How many grid points lie on the circle?
:::

So choose a distance that has many directions. Then shrink the whole grid until this distance becomes 1. **And you have very many pairs at distance 1.**

::: theorem Erdős's grid (1946)
In {g:a suitable grid} the number of pairs at distance 1 per point grows {a:beyond every limit}, though very slowly.
:::

Where do the many directions come from? From the [Gaussian primes](@22.2)! 5, 13 and 17 fall apart into two factors. The product 5 × 13 × 17 = 1,105 can be put together in many ways, and each gives new directions: 32 in all.

Erdős suspected that nothing better exists: that the number of pairs is hardly more than the number of points itself. For almost 80 years nearly everybody believed it.

::: precise
The number of ways to write $m$ as a sum of two squares is 4 times the difference between its divisors with remainder 1 and those with remainder 3 modulo 4. The grid gives $n^{1 + c/log log n}$ pairs. Erdős conjectured $n^{1 + o(1)}$ as an upper limit.
:::

::: quiz
How many grid points have distance √5 from the middle?
- [x] 8
- [ ] 4
> These are the knight's moves on a chessboard.

What do you do with the grid in the end?
- [x] You shrink it until the chosen distance is 1
- [ ] You turn it by 45 degrees
> Shrinking does not change which pairs are equally far apart.
:::

::: recap
In a grid some distances occur in very many directions. This gives more and more pairs per point. Erdős believed that this is about the best possible.
:::
