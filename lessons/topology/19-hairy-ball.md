---
title: You cannot comb a coconut
part: 3
blurb: The hairy ball theorem, and why there is always a windless place.
---
Take a coconut covered in hair and try to comb it flat, with no parting and no tuft. You will always fail. There will be at least one {g:bald spot} or whorl.

The weather says the same. At any moment there is a place on Earth where the horizontal wind is zero.

::: theorem The Hairy Ball Theorem
Every {g:smooth combing} of a sphere has {a:at least one point} where the hair stands up or vanishes.
:::

A doughnut *can* be combed: brush everything round the ring. So the difference must be in the shape. What is it?

## Measuring a bald spot

::: demo whorl
Choose a pattern. Walk once round the black bald spot and watch how the hair turns.
:::

Walk in a small circle around the spot. The hair direction turns as you go and comes back to where it was, so it has made a whole number of turns. That number is the {a:index} of the spot. It is the winding number from lesson 7.

::: theorem The Poincaré–Hopf Theorem
For every combing of a {g:closed surface} with finitely many bald spots, the {a:indices add up to the Euler number}.
:::

The hair is a matter of fashion. You can comb it in endless ways, and the spots move about, split and merge. But the {a:total} is fixed by the {g:surface}.

- **Sphere**: Euler number 2. The total is 2, so there must be a spot. For wind along the lines of latitude there are two whirls, one at each pole: 1 + 1 = 2.
- **Doughnut**: Euler number 0. No spot is needed.
- **Doughnut with two holes**: −2. It cannot be combed either.

## Why it is true

Choose one special combing that you can count. Divide the surface into triangles and let the hair flow from the middle of each face, over the edges, to the corners. Then each corner is a sink of index 1, each edge has a pass of index −1, and each face has a source of index 1. The total is corners − edges + faces. For every other combing the total is the same, because a whole number cannot drift.

::: precise
For a vector field with isolated zeros on a closed manifold $M$, the sum of the indices equals $χ(M)$. A closed connected manifold has a nowhere zero vector field exactly when $χ(M) = 0$.
:::

::: quiz
A combing of a sphere has one bald spot only. What is its index?
- [ ] 1
- [x] 2
> The total must be 2. The double loop in the figure is such a pattern.

Which closed two-sided surface can be combed without any bald spot?
- [x] Only the doughnut
- [ ] All with holes
> The Euler number must be 0, and 2 − 2 × 1 = 0 happens only for one hole.
:::

::: recap
Bald spots are counted with an index, and the total is the Euler number. A sphere has 2, so it can never be combed flat.
:::
