---
title: Every surface is made of trousers
part: 1
blurb: Cutting a complicated thing into the simplest possible pieces.
---
How do you understand a complicated machine? Take it apart. Cut a surface along {g:simple tight loops} that do not touch each other, and go on until no new cut is possible. What are the pieces?

They all look alike: one opening for the waist and two for the legs. Mathematicians really do call them {g:pairs of pants}.

::: demo pants
Add holes, and count the pants and the cuts.
:::

::: theorem Pants Decomposition
A closed surface with $g ≥ 2$ holes can be cut along {a:$3g - 3$} {g:simple loops} into {a:$2g - 2$} {g:pairs of pants}.
:::

For the pretzel these are 3 cuts and 2 pairs of pants. Check it: two pairs have 6 openings, and each cut joins two of them.

## Why pants are perfect

::: theorem The Pants Theorem
Choose {a:any three lengths}. In the {g:saddle world} there is {a:exactly one} {g:pair of pants} whose three openings have these lengths.
:::

So there is nothing left to say about a pair of pants except three numbers. The reason: cut the pants along their seams, and you get two equal six-sided figures with only right angles. Such a hexagon is determined by three of its sides.

This is the plan that Mirzakhani would use again and again: *cut the surface along simple loops, understand the simpler pieces, and put them together again*.

::: precise
A pair of pants is a sphere with three boundary circles. Each hyperbolic pair of pants with geodesic boundary is the double of a right-angled hexagon, and its area is $2π$.
:::

::: quiz
How many pairs of pants do you need for a surface with 3 holes?
- [x] 4
- [ ] 3
> 2 × 3 − 2 = 4.

What do you have to know to describe a pair of pants completely?
- [x] The lengths of its three openings
- [ ] The length of the seams as well
> The seams follow from the three lengths.
:::

::: recap
Every saddle surface is sewn together from pairs of pants, and three lengths describe each of them.
:::
