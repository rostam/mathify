---
title: The clocks tell the truth
part: 8
blurb: What was announced four days before this course was written.
---
Until 2026 the conjecture was only known for rank 0 and 1, thanks to Gross, Zagier, Kolyvagin and others. On 19 December 2026 OpenAI published a proof for **all** elliptic curves over the fractions. It is 896 pages long.

::: theorem The rank conjecture (proof announced in 2026)
For every {g:elliptic curve} over the fractions, the {a:rank} equals the order of the {a:zero} of $L(s)$ at 1.
:::

This is the form for which a million dollars has been offered. A finer version predicts more than the rank. It remains open in general.

## The idea: directions in a grid

The points with fractions form a kind of {g:grid}, if you measure their size by the number of digits. The rank is the **number of independent directions** in this grid. With rank 1 it is a row, with rank 2 a surface.

::: demo px-lattice
Choose the rank and enlarge the circle. How fast does the number of points grow?
:::

The proof has two halves.

- **From points to zeros.** If there are $m$ independent points, you can shift things along the curve in $m$ directions. This leaves traces on every clock and forces the function to be zero to the order $m$.
- **From zeros to points.** This is the hard half. From the counts one works out that there must be $r$ independent *directions*, even before knowing a single point. Then a point is made from each direction.

## Has it been checked?

Andrew Sutherland at MIT reported on 20 December that the Lean proof had passed all his checks. No experts had yet reviewed the 896 pages by 23 December 2026. A theorem this fresh deserves patience.

## What is still open

- The finer formula: which number exactly comes first after the zero?
- Are there curves with **arbitrarily high rank**? Nobody knows. The record is at least 29.

::: quiz
What was known before December 2026?
- [x] The cases of rank 0 and 1
- [ ] Nothing at all
> For rank 2 and higher there was hardly any approach.

What is the rank in the picture of the grid?
- [x] The number of independent directions
- [ ] The number of points
> In a row there is one direction, on a surface there are two.
:::

::: recap
According to a proof from December 2026 the clocks always give the right rank. The proof finds directions in the grid of points.
:::
