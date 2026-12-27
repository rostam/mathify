---
title: Conway’s knot
part: 5
blurb: For fifty years it resisted everyone. Then a student took it on, in under a week.
---
This knot has eleven crossings. All simple tests say “plain ring”: colour number 1, Alexander polynomial 1.

::: demo kt-conway
Conway’s knot and its twin. Almost all formulas are the same for both.
:::

It has a twin. If you cut a part out of the drawing with a cookie cutter, turn it over and put it back, one becomes the other. This is called *mutation*. The twin, the knot of Kinoshita and Terasaka, is {g:slice}. And Conway’s knot?

By around 2018 this had been settled for all of the thousands of knots with fewer than 13 crossings, except for this *one*. It was drawn on a gate at the mathematics department in Cambridge. Every known test failed, for the tests could not tell the twins apart.

In the summer of 2018 Lisa Piccirillo, a doctoral student, heard about it at a conference. She worked on it in the evenings, since she did not regard it as real mathematics for her thesis. In less than a week she had the solution.

::: theorem Piccirillo’s Theorem (2018)
{g:Conway’s knot} is {a:not slice}.
:::

Her idea: do not look at the knot, but at a {g:four-dimensional shape} that is built from it, its *trace*. Whether a knot is slice can be read from its trace. Now find a *different* knot with the *same* trace. She drew such a partner by hand. And for the partner, a number from Khovanov homology (lesson 21) showed that it is not slice. So Conway’s knot is not slice either.

By the way: if one allows wild, crumpled discs that cannot be smoothed, Conway’s knot *is* the edge of such a disc. Michael Freedman proved this in 1982 for all knots with Alexander polynomial 1. This gap between crumpled and smooth exists in no other dimension in this way.

::: precise
The trace $X(K)$ is $B^4$ with a 0-framed 2-handle attached along $K$. $K$ is slice if and only if $X(K)$ embeds smoothly in $S^4$. Piccirillo’s partner $K'$ has $X(K') ≅ X(11n34)$ and Rasmussen invariant $s(K') = 2 ≠ 0$. (Annals of Mathematics, 2020.)
:::

::: quiz
What was Piccirillo’s trick?
- [ ] She tried out all drawings
- [x] She found another knot with the same four-dimensional shape
> The known test worked for this partner.

What do Conway’s knot and its twin have in common?
- [x] The Alexander and the Jones polynomial
- [ ] Both are slice
> Only the twin is slice.
:::

::: recap
Conway’s knot looks like a plain ring to many tests and is not slice. Lisa Piccirillo proved it by means of a partner knot.
:::
