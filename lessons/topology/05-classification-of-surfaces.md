---
title: The complete list of surfaces
part: 1
blurb: Every closed surface there is, sorted by two simple questions.
---
Biologists will never finish their list of species. Topologists have finished theirs, at least for {g:closed surfaces}: those in one piece, of limited size, with no edge.

You only need two building tricks, starting from a sphere.

- **Add a handle.** Cut two holes and join them by a tube, like the handle of a bag.
- **Add a crosscap.** Cut one hole and sew a Möbius band onto it. Both have a single round edge, so they fit, although you need a fourth dimension to do it without crossings.

::: demo classify
Add handles and crosscaps.
:::

::: theorem Classification of Surfaces
Every {g:closed surface} is a sphere with {a:some number of handles}, or a sphere with {a:some number of crosscaps}. No two on this list are the same.
:::

## Two questions are enough

Give me any closed surface, however crumpled. I ask:

1. Is it {g:two-sided}, or does it contain a Möbius band?
2. What is its {a:Euler number}?

The two answers name the surface completely. A question about rubber has become a tiny table.

## Why it is true

Start with a polygon and its gluing word (lesson 4). There are a few cut-and-paste moves that tidy the word without changing the surface. Step by step, every word can be brought to a standard form: first the handles, then the crosscaps. If both occur, each handle can be traded for two crosscaps.

## One dimension up

What about three-dimensional worlds, such as the universe we live in? There the list is infinitely richer. William Thurston guessed its structure in the 1970s, and Grigori Perelman proved it in 2003. We will meet him in lesson 29. In four dimensions and above, it is known that *no* complete recipe for sorting all shapes can exist.

::: precise
Every closed connected surface is homeomorphic to exactly one of: the sphere, a connected sum of $g ≥ 1$ tori, or a connected sum of $k ≥ 1$ projective planes. The Euler characteristics are $2$, $2 - 2g$ and $2 - k$.
:::

::: quiz
A two-sided closed surface has Euler number −4. How many handles?
- [ ] 2
- [x] 3
- [ ] 4
> 2 − 2 × 3 = −4.

Why is the Euler number not enough by itself?
- [x] The doughnut and the Klein bottle both have 0
- [ ] It is too hard to compute
> One is two-sided and the other is not. That is the second question.
:::

::: recap
Handles or crosscaps, and how many: that is the full list of closed surfaces.
:::
