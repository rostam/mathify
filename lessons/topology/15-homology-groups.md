---
title: A shape’s list of numbers
part: 3
blurb: Betti numbers, the Euler number explained, and a loop that needs two laps.
---
For every {g:shape} we now have a list: how many holes of size 0, of size 1, of size 2 and so on. These are the {a:Betti numbers}.

::: demo betti
Choose a shape and read its list.
:::

## The Euler number explained

In lesson 3 the sum "corners minus edges plus faces" came out the same for every drawing, almost by magic. Here is the reason.

::: theorem The Euler–Poincaré Formula
For every {g:shape} built from cells, the {a:alternating sum of its cells} equals the {a:alternating sum of its Betti numbers}.
:::

For the doughnut: 1 − 2 + 1 = 0. For the sphere: 1 − 0 + 1 = 2. The left side depends on how you cut. The right side only depends on the holes. So the answer cannot depend on the cutting.

The reason is bookkeeping. Each cell does one of two jobs. It either *creates* a hole one size up from its rim, or it *fills* one. Each filling cancels a creation of the size below, plus against minus. What is left over are the true holes.

## Loops that need two laps

Homology has a surprise that Betti numbers miss. On the {g:Klein bottle} there is a loop that is not a rim. But walk along it *twice*, and the double loop is a rim.

This is called {a:torsion}. It is the signature of a twist. In the group you find a piece in which 1 + 1 = 0, written ℤ/2. So the full answer for size 1 is not the number 1 but the group ℤ + ℤ/2.

That is why Noether's advice mattered. The group knows about the twist, and the number does not.

## A machine for everything

To compute homology, write down a table of which edges bound which triangles, and simplify it by adding and subtracting rows. This is the same routine as solving equations at school. It always finishes. That is homology's great advantage.

::: precise
Each $H_n$ of a finite complex is a finitely generated abelian group: $ℤ^b$ plus a finite torsion part. For the Klein bottle, $H_1 = ℤ ⊕ ℤ/2$ and $H_2 = 0$.
:::

::: quiz
A shape has Betti numbers 1, 4, 1. What is its Euler number?
- [ ] 6
- [x] −2
- [ ] 2
> 1 − 4 + 1 = −2. It is the doughnut with two holes.

What does torsion tell you?
- [x] There is a twist: some loop becomes a rim after several laps
- [ ] The shape has no holes
> The Klein bottle is the standard example.
:::

::: recap
Homology gives a list of groups. Their sizes are the Betti numbers, their alternating sum is the Euler number, and torsion records twists.
:::
