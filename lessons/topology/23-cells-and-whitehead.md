---
title: Building with cells
part: 4
blurb: CW complexes, and Whitehead’s test for two shapes being the same.
---
A child's building set has few kinds of parts, yet you can build anything. Topology has such a set. Its parts are {g:cells}: points, lines, discs, solid balls, and so on, one kind for every dimension.

::: demo cells
Assemble a doughnut from four pieces.
:::

The only rule is: attach each cell along its {g:rim} to what is already there. A shape built this way is a {g:cell complex}. J. H. C. Whitehead introduced them in 1949, and today they are the standard setting for the subject.

Few cells are needed.

- A sphere of any dimension: one point and one cell whose whole rim is crushed to that point. Imagine gathering up the edge of a cloth to make a bag.
- A doughnut: one point, two lines, one sheet.
- A closed surface with $g$ handles: one point, $2g$ lines, one sheet.

## What the attaching knows

Two shapes can use the same numbers of cells and still differ, because the rims are glued in different ways. Take one point, one line and one sheet. The line makes a circle. Now wrap the rim of the sheet round it:

- once: the result is a disc, with no holes
- twice: the result is the projective plane, with a loop that needs two laps
- zero times: the result is a sphere with a circle attached

So the whole secret of a shape lies in how the {g:rims} are {a:wrapped}. A rim is a sphere. So we need to understand maps of {g:spheres}, and that is what this part of the course is about.

## When are two shapes the same?

::: theorem Whitehead’s Theorem
Let a {g:map} go from one connected cell complex to another. If it matches their {a:homotopy groups in every size}, then the two shapes have the {g:same homotopy type}.
:::

This says that homotopy groups miss nothing: spheres mapped into a shape are enough to detect everything about its homotopy type. There is one warning. You need an actual map that does the matching. Two shapes can have equal lists of groups by coincidence and still be different.

::: precise
A weak homotopy equivalence between CW complexes is a homotopy equivalence. For simply connected complexes it is enough that the map induces isomorphisms on homology.
:::

::: quiz
How many cells are needed for a sphere of dimension 10?
- [x] 2
- [ ] 10
- [ ] 1,024
> One point, and one cell of dimension 10 with its rim crushed to the point.

Two shapes have the same homotopy groups, but no map is known. Are they the same?
- [ ] Yes, by Whitehead's theorem
- [x] Not necessarily
> The theorem needs a map that causes the matching.
:::

::: recap
Shapes are built from cells glued along their rims. A map that matches all homotopy groups makes two such shapes the same.
:::
