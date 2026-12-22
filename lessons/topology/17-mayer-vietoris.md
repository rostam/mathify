---
title: Cut, count and glue
part: 3
blurb: The Mayer–Vietoris theorem: holes of a whole from holes of its parts.
---
In a class, 15 children play football and 12 play chess. How many play something? You add, then subtract those who play both, because you counted them twice. The same trick works for {g:shapes}.

::: demo discs
Drag the discs. Try to make a hole appear, then close it.
:::

::: theorem Counting by overlaps
The {a:Euler number} of two {g:shapes joined together} is the sum of their Euler numbers, {a:minus the Euler number of the overlap}.
:::

That gives one number. The full story, for all holes at once, is better.

## Where do holes come from?

Cover a circle with two overlapping arcs. Neither arc has a hole. Yet together they have one! Where did it come from?

Look at the overlap. It consists of {g:two separate pieces}. Go from the first piece to the second along one arc, and come back along the other. That is the new loop.

So a hole of size 1 in the whole can come from *separate pieces*, a hole of size 0, in the overlap. In general, holes of the whole have only two sources:

- holes that already existed in the parts, or
- holes {a:one size smaller} in the overlap.

::: theorem The Mayer–Vietoris Sequence
The {a:homology} of the overlap, of the parts and of the whole fit into one {a:endless chain}, in which everything that leaves one group is exactly what vanishes in the next.
:::

Such a chain is called an {a:exact sequence}. It is like perfect accounting: nothing is lost and nothing is invented. If you know two out of every three entries, you can often work out the third.

## Spheres of every dimension

Cut a sphere into two caps. Each cap can be squashed to a point, so it has no holes. The overlap is a belt round the equator, which is a circle. So the sphere's hollow comes from the circle's loop, one size up. Repeat this, and you know the homology of spheres in every dimension: one piece, and one hole of the top size.

In particular, spheres of different dimensions are different, and so our three-dimensional space cannot be stretched into a four-dimensional one. That sounds obvious, but it was not proved until Brouwer did so in 1911.

::: precise
For open sets $A, B$ covering $X$ there is a long exact sequence $… → H_n(A ∩ B) → H_n(A) ⊕ H_n(B) → H_n(X) → H_{n-1}(A ∩ B) → …$
:::

::: quiz
Two discs overlap in one patch. What is the Euler number of the union?
- [x] 1
- [ ] 2
- [ ] 0
> 1 + 1 − 1 = 1. The union is one piece with no hole.

Two parts without holes overlap in three separate pieces. How many loops has the whole?
- [ ] None
- [x] 2
- [ ] 3
> Euler number: 1 + 1 − 3 = −1. One piece minus loops is −1, so there are 2 loops.
:::

::: recap
Holes in a union come from its parts or from the overlap, one size down. An exact sequence keeps the accounts.
:::
