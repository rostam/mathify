---
title: Patterns from polygons
part: 6
blurb: Whole numbers where you would expect fractions.
---
Write down a row of 1s. Below it, shifted by half a step, a row of numbers of your choice. Then keep calculating with one rule: in every small diamond, {a:left times right is one more than top times bottom}. So you have to divide all the time. Normally ugly fractions appear.

::: demo ac-frieze
Change the cut. Each corner counts the triangles that meet there.
:::

But if you take the numbers from a {g:polygon cut into triangles}, everything stays whole. And at the end there is a row of 1s again! Harold Coxeter studied these {a:frieze patterns} in 1971.

::: theorem The Theorem of Conway and Coxeter (1973)
The {a:frieze patterns of whole positive numbers} correspond exactly to the {g:polygons cut into triangles}.
:::

So their number is a Catalan number once more (lesson 1).

## A surprise in the year 2000

Take a cut polygon and write a letter on each line. If you flip a diagonal in a square, the new one is calculated by the same kind of rule: *old times new = side times side + side times side*. After many flips you have divided again and again. You would expect terrible fractions with long sums below the line. But below the line there is always only a {a:single product}. Everything else cancels!

Sergey Fomin and Andrei Zelevinsky saw in this a general law and called such structures {g:cluster algebras}. Their *Laurent phenomenon* says that it always works like this. And when they asked which cluster algebras are finite, out came the same list as for the {g:rooms of mirrors} in lesson 28.

Since then clusters have been found almost everywhere: in the geometry of surfaces, in the scattering of particles, and in number patterns that had puzzled people for years. It is one of the fastest-growing parts of the field.

::: precise
Exchange relation: $x_k x_k' = ∏ x_i + ∏ x_j$ over arrows into and out of $k$ in a quiver. Every cluster variable is a Laurent polynomial in any given cluster (Fomin and Zelevinsky, 2002), with nonnegative coefficients (Lee and Schiffler, 2015, for quivers; Gross, Hacking, Keel and Kontsevich, 2018, in general).
:::

::: quiz
What do the numbers in the second row of the pattern stand for?
- [x] How many triangles meet at each corner
- [ ] The lengths of the sides
> With other numbers the pattern does not usually close with whole numbers.

What is surprising about flipping diagonals?
- [x] Below the line there is only ever a single product
- [ ] There is only one way to cut the polygon
> Normally sums in the denominator should appear.
:::

::: recap
Polygons cut into triangles give patterns of whole numbers. Behind them are cluster algebras, in which fractions stay unexpectedly simple.
:::
