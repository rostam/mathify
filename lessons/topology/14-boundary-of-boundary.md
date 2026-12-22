---
title: A rim has no rim
part: 3
blurb: Three words of geometry that power all of homology.
---
The rim of a plate is a circle. What is the rim of the circle? It has none: a circle has no ends. The surface of a ball is a sphere. What is the edge of the sphere? None again.

::: demo rim
Select triangles in any pattern. The blue line is the rim of your selection.
:::

However you choose, the {g:rim} never has loose ends.

::: theorem The boundary of a boundary is zero
Take any {g:solid region}. Its rim is {a:always closed}: the rim of the rim is empty.
:::

## Why it is true

Start with one triangle. Its rim has three edges, and each corner is touched by two of them. An end that appears twice is not an end.

Now add triangles. If two of them share an edge, that edge lies *inside* and disappears from the rim. At each corner, edges come and go in pairs. So the number of rim edges at a corner is always {a:even}, and nothing dangles.

## Turning it into arithmetic

A computer does not see pictures. So give every triangle, edge and point a name, and allow {a:sums} of them. A selection of triangles is a sum such as $T_1 + T_4$. Such a sum is called a {a:chain}. The rim becomes a rule that turns sums of triangles into sums of edges.

If every edge has a direction, then walking an edge backwards counts as minus. Edges inside cancel, one plus against one minus. The whole theorem becomes "it all adds up to zero".

Then homology is a division of labour:

- {a:Cycles}: chains whose rim is zero. These are the closed things.
- {a:Boundaries}: chains that *are* a rim.
- Every boundary is a cycle. That is the theorem.
- {a:Homology} is what remains: cycles, with boundaries counted as zero.

If the theorem were false, that last line would make no sense. In the 1920s Emmy Noether pointed out that these remainders are {a:groups}, not just numbers. The whole subject was rewritten because of her remark.

::: precise
A chain complex is a sequence of abelian groups with maps $d$ such that $d d = 0$. The homology $H_n$ is the kernel of $d$ on $C_n$ divided by the image of $C_{n+1}$.
:::

::: quiz
Which of these is a cycle?
- [x] A closed loop of edges
- [ ] A path from one corner to a different one
> The path has two loose ends, so its rim is not zero.

Is every cycle a boundary?
- [ ] Yes
- [x] No, and the ones that are not are the holes
> If every cycle were a boundary, there would be no holes at all.
:::

::: recap
Rims are closed. Because of that, "closed things that are not rims" makes sense, and it can be computed.
:::
