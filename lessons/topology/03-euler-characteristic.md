---
title: Corners minus edges plus faces
part: 1
blurb: Euler’s formula, a number that sees the hole in a ring.
---
Take any solid with flat faces. Count its corners, subtract its edges, add its faces.

::: demo solids
Go through the solids. Watch the last number.
:::

It is always 2, until you come to the ring.

::: theorem Euler’s Formula
For every {g:sphere-like} surface divided into faces, {a:corners − edges + faces = 2}. For a surface with $g$ holes like a doughnut, it is {a:$2 - 2g$}.
:::

The number is called the {a:Euler number} or Euler characteristic. It does not depend on how you cut up the surface. It depends only on the {g:surface}.

## Why it is true

Think of the surface as made of rubber with lines drawn on it. Try changing the drawing a little.

- **Draw a new line across a face.** You gain 1 edge, and one face becomes two. Edges +1, faces +1. The total does not change.
- **Put a new corner on an edge.** You gain 1 corner, and one edge becomes two. Again no change.

You can get from any drawing to any other by such steps and their reverses. So the total is the same for every drawing on the same surface. To find its value, use the simplest drawing you can.

## Something you can feel in your hands

A football is made of pentagons and hexagons, with three meeting at each corner. Euler's formula forces the number of pentagons to be **exactly 12**. It does not matter how large the ball is. The same is true of soccer-ball molecules and the shells of many viruses.

::: precise
For a finite cell complex $X$, the Euler characteristic is the alternating sum of the numbers of cells in each dimension. It is a homotopy invariant, written $χ(X)$.
:::

::: quiz
A surface like a sphere has 10 corners and 15 edges. How many faces has it?
- [ ] 5
- [x] 7
- [ ] 25
> 10 − 15 + 7 = 2.

You get the answer 0 for some closed two-sided surface. What is it?
- [ ] A sphere
- [x] A doughnut
> 2 − 2 × 1 = 0, so it has one hole.
:::

::: recap
Corners minus edges plus faces depends only on the surface. It is 2 for a sphere and drops by 2 with each hole.
:::
