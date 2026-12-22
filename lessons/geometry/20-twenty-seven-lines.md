---
title: Twenty-seven lines
part: 5
blurb: Every smooth cubic surface carries the same number of straight lines.
---
Take one equation of degree 3 in three letters. It draws a {g:surface} in space, all curves and saddles. You might not expect to find any straight lines on it.

::: demo surface
A cubic surface found by Alfred Clebsch in 1871. Drag to turn it.
:::

There are lines, and there are always the same number of them.

::: theorem The Cayley–Salmon Theorem (1849)
Every smooth {g:cubic surface} in complex projective space contains {g:exactly 27 straight lines}.
:::

It does not matter which cubic you choose. Change the numbers in the equation and the surface bends, the lines swing round to new positions, but as long as it stays smooth there are 27.

## Why some, but not too many

Count freedom, as in lesson 13.

- A {g:line} in space can be described with 4 numbers. For instance, say where it hits the floor (2 numbers) and where it hits the ceiling (2 more).
- For a line to lie inside a cubic surface, the cubic has to be zero all along it. On a line, the cubic becomes a one-letter equation of degree 3, which has 4 pieces, and all 4 must vanish. That is 4 {a:conditions}.

4 freedoms minus 4 conditions leaves dimension 0: a finite number of lines. For a flat plane, there is freedom to spare, so it has infinitely many lines. For a typical surface of degree 4 there are 5 conditions, one too many, so it has none. Degree 3 is the perfect balance.

## Why exactly 27

As the surface changes, lines cannot appear or vanish, for the same reason that Bézout's count is steady. So every smooth cubic has the same number, and it is enough to count on one example.

Take $x^3 + y^3 + z^3 + w^3 = 0$. Pair up the four letters, which can be done in 3 ways. In each pair, set one letter equal to minus the other, multiplied by one of the 3 cube roots of 1. That gives 3 × 3 × 3 = 27 lines, and one can check there are no more.

On most cubic surfaces, some of the 27 lines are complex and cannot be seen. Clebsch's surface is special because **all 27 are visible**. In the 1800s, universities bought plaster models of it for their display cabinets.

::: precise
Lines in projective 3-space form the Grassmannian $G(2, 4)$ of dimension 4. The lines on a cubic are the zeros of a section of a rank 4 bundle, whose top Chern class is 27. The symmetries of the way the lines meet form the Weyl group of $E_6$, with 51,840 elements.
:::

::: quiz
You bend one smooth cubic surface into another, staying smooth all the way. The number of lines
- [x] stays 27
- [ ] can go up or down
> The lines move, but the count over the complex numbers is fixed.

Why does a typical surface of degree 4 have no lines?
- [ ] It is too curved to hold any
- [x] There are 5 conditions but only 4 freedoms
> Some special surfaces of degree 4 do have lines, but a randomly chosen one does not.
:::

::: recap
Four freedoms, four conditions, twenty-seven lines. This theorem opened the modern art of counting shapes.
:::
