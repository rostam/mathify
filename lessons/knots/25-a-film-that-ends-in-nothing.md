---
title: A film that ends in nothing
part: 5
blurb: Some knots are the edge of a disc, if four dimensions are allowed.
---
In our space only the plain ring is the edge of a {g:disc}. But what if the disc may dip into the fourth dimension?

::: demo kt-slice
Let the film run. A knot becomes two rings, and in the end nothing is left.
:::

Read the film as a stack of pictures along the fourth direction. In each picture you see a slice. The whole stack is a *disc* whose edge is the knot. Such knots are called {g:slice knots}. The name comes from slicing: if you cut a knotted sphere in four-dimensional space in two, the cut is such a knot.

In the figure a single cut across the band is enough. The knot has 8 crossings and is called 8₂₀. Other examples are the stevedore knot 6₁, and the sum of any knot and its mirror image.

::: theorem The Fox–Milnor Condition (around 1957)
If a {g:knot} is {g:slice}, its {a:Alexander polynomial} is a product of the form {a:$f(t) × f(1/t)$}. In particular its colour number is a {a:square number}.
:::

So the trefoil with colour number 3 is not slice, and neither is the figure-eight with 5. The stevedore knot has 9, a square.

If two knots differ only by a slice knot, they are regarded as related. With this, the anti-knot from lesson 5 exists after all: it is the mirror image! Knots become a group, and no one has yet fully understood how it is built.

## The oldest question of this kind

In the figure the film is especially simple: rings only *join or split*, and at the end they shrink. No new ring ever appears out of nothing. Knots with such a film are called *ribbon knots*. In 1962 Ralph Fox asked whether *every* slice knot is a ribbon knot. This question is still open.

::: precise
$K$ is smoothly slice if it bounds a smooth disc in $B^4$, ribbon if the disc can be chosen without local maxima of the radius function. The slice-ribbon conjecture is open. $Δ(8_{20}) = (t - 1 + t^{-1})^2$. The concordance group is infinitely generated, and contains elements of order 2 such as $4_1$.
:::

::: quiz
What does the film show?
- [x] The slices of a disc in four-dimensional space
- [ ] How a knot is torn in ordinary space
> Each picture is a slice, and time is the fourth direction.

Why is the trefoil not slice?
- [ ] It has too few crossings
- [x] Its colour number 3 is not a square number
> That is what the Fox–Milnor condition requires.
:::

::: recap
A slice knot is the edge of a disc in four-dimensional space. Its colour number must be a square. Whether every slice knot is a ribbon knot is an open question.
:::
