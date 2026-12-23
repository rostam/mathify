---
title: The brick factory
part: 16
blurb: A question from hard times.
---
In 1944 the mathematician Pál Turán had to do forced labour in a brick factory near Budapest. The bricks were pushed on small wagons from the {g:kilns} to the {g:storage yards}. A track led from every kiln to every yard. On the tracks the work was easy. But where **two tracks crossed**, the wagons jumped off the rails and the bricks fell down.

Turán wondered: could the tracks be laid with fewer {a:crossings}?

::: demo px-rows
Choose the numbers of kilns and yards. All kilns stand in one row, all yards in another.
:::

With two rows the crossings are easy to count. Choose **two kilns and two yards**: their four tracks cross exactly once. So there are as many crossings as there are ways to choose two kilns and two yards.

::: theorem Two rows
Place {a:$m$} kilns in one row and {a:$n$} yards in the other. Then straight {g:tracks} cross {a:$m(m−1)/2 × n(n−1)/2$} times.
:::

For 10 kilns and 10 yards that is 2,025. This is a lot, and one can do much better. In lesson 3 it will be only 400.

::: precise
The network with $m + n$ dots and all lines between the two groups is the complete bipartite graph $K_{m,n}$. Its crossing number is the smallest number of crossings among all drawings in the plane, with curved lines allowed.
:::

::: quiz
What caused trouble in the factory?
- [x] The places where two tracks crossed
- [ ] The length of the tracks
> The wagons jumped off the rails there.

How often do the tracks from two kilns to two yards cross, if both stand in rows?
- [x] Once
- [ ] Four times
> Only the two diagonal tracks cross.
:::

::: recap
Turán wanted tracks from every kiln to every yard with as few crossings as possible. Two rows are a poor plan.
:::
