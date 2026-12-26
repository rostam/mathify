---
title: Moving charges
part: 2
blurb: How to prove that a pattern cannot be avoided.
---
How can one know that *every* map contains a pattern from the list? There are infinitely many maps. The method for this is called {g:discharging}, and it works like an accountant.

Give each dot a {a:charge}: 6 minus the number of its neighbours. A dot with 5 neighbours gets +1, one with 6 gets 0, one with 8 gets −2.

::: demo tg-charge
Add dots and watch the charges. The sum never changes.
:::

::: theorem The sum of charges
In every {g:planar network made of triangles} the {a:charges 6 − neighbours} add up to {a:exactly 12}.
:::

This is just Euler’s formula in new clothes. You may think of it as curvature: a positive charge is a corner like on a cube, a negative one is a saddle. A ball always has the total curvature 12 in these units.

Now comes the trick. Move the charges around by fixed rules, such as: "Every dot with 5 neighbours gives one fifth to each neighbour with 7 or more." *Moving does not change the sum.* So afterwards there is still a dot with positive charge somewhere. You then look at what its surroundings can be like. This gives a finite list of patterns, and one of them has to occur.

A small example: if no dot has fewer than 5 neighbours, then there are at least {a:twelve dots with exactly 5}. That is why a football has twelve pentagons, and why there are always twelve in certain carbon molecules.

Today this method is used in hundreds of proofs, far beyond maps.

::: precise
For a triangulation of the sphere: $Σ(6 - deg v) = 6V - 2E = 12$, because $E = 3V - 6$. Wernicke (1904): if the minimum degree is 5, there is a 5-vertex adjacent to a vertex of degree 5 or 6.
:::

::: quiz
What charge does a dot with 7 neighbours have?
- [x] −1
- [ ] +1
> 6 − 7 = −1.

Why may you move charges about?
- [ ] Because they are small
- [x] The sum stays the same, so a positive dot remains somewhere
> From this one concludes what the neighbourhood of this dot must look like.
:::

::: recap
The charges always add up to 12. Since they are only moved, some place stays positive, and that leads to an unavoidable list.
:::
