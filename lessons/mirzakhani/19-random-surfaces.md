---
title: What does a random surface look like?
part: 4
blurb: Choose from the space of all shapes, blindfolded.
---
If you can measure a space, you can also choose from it *at random*, just as you choose a random point on a dartboard. So Mirzakhani asked: what does a typical surface with very many holes look like? Has it thin necks? Is it easy to cut in two?

::: demo shortest
How likely is it that a random surface with very many holes has a loop this short?
:::

::: theorem Short loops are a matter of luck (Mirzakhani and Petri, 2017)
On a {g:random surface with very many holes}, the number of {g:tight loops} with length in a fixed range follows the {a:law of rare events}, the same law as for raindrops on a tile.
:::

So one can calculate that the shortest loop has an average length of about 1.61.

::: theorem Random surfaces hold together (Mirzakhani, 2013)
A {g:random surface with many holes} is {a:almost certainly} well connected: {g:no cheap cut} divides it into two large parts, and {a:from any point to any other} it is not far.
:::

They are the counterpart of the *expanders* in the [graph theory course](graph-25-expanders.html): networks with few lines but no weak spots.

## Why average things?

To know a typical surface, you need volumes for a very large number of holes. She and Peter Zograf worked out how these volumes grow. With it she opened a new field. Many people work in it today, and part 6 tells of one of its great successes.

::: precise
As $g → ∞$, the number of primitive closed geodesics with length in $[a, b]$ converges to a Poisson variable with mean equal to the integral of $(cosh t - 1)/t$ over $[a, b]$. Mirzakhani: with probability tending to 1, the Cheeger constant is at least 0.099 and the diameter is at most $40 log g$.
:::

::: quiz
What do you need in order to choose a surface at random?
- [x] A way to measure the space of shapes
- [ ] A list of all surfaces
> Equal volumes should have equal chances.

How does a random surface with many holes typically look?
- [x] Well connected, without cheap cuts
- [ ] Like a long thin chain
> A chain would be easy to cut, and that is extremely unlikely.
:::

::: recap
Volumes make chance possible. Typical surfaces with many holes are well connected, and their short loops follow the law of rare events.
:::
