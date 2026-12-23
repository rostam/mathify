---
title: The same distance
part: 24
blurb: Points that are one step apart.
---
Lay some coins on a table. How many pairs can be **exactly one step apart**, say 10 centimetres from centre to centre? In 1946 Paul Erdős asked this for any number of points. It is one of those questions that children understand and that experts despair of.

::: demo px-ones
Choose a pattern and the number of points. How many pairs have distance 1?
:::

In {g:a row} there is one pair fewer than there are points. A grid of squares is better: each inner point has 4 neighbours. A grid of triangles is better still, for there each has {a:6}. So one gets almost {a:3 pairs per point}.

::: theorem Neighbours that keep their distance
If {g:no two points are closer than 1}, then there are at most {a:$3n$ pairs} at distance 1 among $n$ points.
:::

But the points may be closer than 1! Then much more is possible. With 7 points one gets 12 pairs in a triangular grid. With 9 points the best is 18, and there the points no longer lie on a simple grid.

Can the number of pairs per point grow **without limit**? Yes. The next lesson shows how.

::: precise
$u(n)$ is the largest number of pairs at distance 1 among $n$ points in the plane. The first values, from $n = 2$ on, are 1, 3, 5, 7, 9, 12, 14, 18, 20.
:::

::: quiz
How many neighbours does an inner point of the triangular grid have?
- [x] Six
- [ ] Four
> Six triangles meet at each point.

What are two points allowed to do in Erdős's question?
- [x] Be closer than 1
- [ ] Lie on the same spot
> Only pairs at distance exactly 1 are counted. The others may be at any distance.
:::

::: recap
We look for arrangements in which as many pairs as possible have the same distance. The triangular grid gives almost three pairs per point, but more is possible.
:::
